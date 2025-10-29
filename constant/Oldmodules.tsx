import {
  MdAccountBalance,
  MdAdminPanelSettings,
  MdAccountCircle,
} from "react-icons/md";
import { AiOutlineAudit } from "react-icons/ai";
import { IoIdCard, IoCart } from "react-icons/io5";
import {
  FaUsers,
  FaCarCrash,
  FaCar,
  FaExchangeAlt,
  FaShieldAlt,
  FaMoneyCheckAlt,
  FaBoxOpen,
  FaTools,
  FaClipboardCheck,
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { RiBankFill } from "react-icons/ri";
import { GrUserAdmin } from "react-icons/gr";
import { GiReceiveMoney } from "react-icons/gi";
import { FaBalanceScale } from "react-icons/fa";
import { FaWrench } from "react-icons/fa";
export const OldtreeData = [
  {
    title: "Accounts",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={30} className="" title="Account" />
      </div>
    ),
    url: "#",
    key: "1",
    children: [
      {
        title: "Discount |",
        key: "1.1",
        url: "/autovyn/account",
        children: [
          {
            title: "Booking |",
            key: "1.1.1",
            url: "/autovyn/account/discount/booking",
          },
          {
            title: "Approver Grid |",
            key: "1.1.3",
            url: "/autovyn/account/discount/approvergrid",
          },
          {
            title: "Recent Approvals |",
            key: "1.1.10",
            url: "/autovyn/account/discount/recentapprover",
          },
          {
            title: "Maruti Offers |",
            key: "1.1.11",
            url: "/autovyn/account/discount/Maruti_Offers",
          },

 {
            title: "Consumable Receivable Tracker |",
            key: "1.1.15",
            Abbr: "Consumable Receivable |",
            Home_Visible: 1,
            url: "/autovyn/sales/MSIL_RECEIVABLE/Consumer_Receivable",
          },

          {
            title: "Available Models |",
            key: "1.1.13",
            url: "/autovyn/account/discount/Available_Model",
          },
          {
            title: "Discount Dashboard |",
            key: "1.1.4",
            url: "/autovyn/account/discount/dashboard",
          },
          {
            title: "Reapproval |",
            key: "1.1.6",
            url: "/autovyn/account/discount/reapproval",
          },
          {
            title: "For Accounts |",
            key: "1.1.5",
            url: "/autovyn/account/discount/discountaccounts",
          },
          {
            title: "Discount Report User Wise |",
            key: "1.1.7",
            url: "/autovyn/account/discount/discountreportuser",
          },
          {
            title: "Discount Report Branch Wise |",
            key: "1.1.8",
            url: "/autovyn/account/discount/discountreportbranch",
          },
          {
            title: "Discount Report |",
            key: "1.1.9",
            url: "/autovyn/account/discount/discountreport",
          },
          {
            title: "Discount Report (All) |",
            key: "1.1.12",
            url: "/autovyn/account/discount/discountreports",
          },
        ],
      },
      {
        title: "Manual Discount |",
        key: "1.12",
        url: "/autovyn/account",
        children: [
          {
            title: "Discount Entry |",
            key: "1.12.1",
            url: "/autovyn/account/manualdiscount/booking",
          },
          {
            title: "Discount Grid |",
            key: "1.12.2",
            url: "/autovyn/account/manualdiscount/discountgrid",
          },
          {
            title: "Approver Grid |",
            key: "1.12.3",
            url: "/autovyn/account/manualdiscount/approvergrid",
          },
          {
            title: "Discount Report |",
            key: "1.12.5",
            url: "/autovyn/account/manualdiscount/discountreport",
          },
          {
            title: "Discount Report User Wise |",
            key: "1.12.7",
            url: "/autovyn/account/manualdiscount/discountreportuser",
          },
          {
            title: "Discount Report Branch Wise |",
            key: "1.12.8",
            url: "/autovyn/account/manualdiscount/discountreportbranch",
          },
        ],
      },
      {
        title: "Payout |",
        key: "1.2",
        url: "#",
        children: [
          {
            title: "Dashboard |",
            key: "1.2.1",
            url: "/autovyn/account/payout",
          },
          {
            title: "All Data View |",
            key: "1.2.12",
            url: "/autovyn/account/payout/convertfinancer",
          },
          {
            title: "Payout Master |",
            key: "1.2.10",
            url: "/autovyn/account/payout/financemaster",
          },
          {
            title: "Create Financer |",
            key: "1.2.13",
            url: "/autovyn/account/payout/createfinancer",
          },
          {
            title: "Finance Details Pending |",
            key: "1.2.2",
            url: "/autovyn/account/payout/payoutfinancedeatils",
          },
          {
            title: "Payout Pending |",
            key: "1.2.3",
            url: "/autovyn/account/payout/payoutpendingdata",
          },
          {
            title: "Document Upload |",
            key: "1.2.4",
            url: "/autovyn/account/payout/payoutdocument",
          },
          {
            title: "Excel Import |",
            key: "1.2.9",
            url: "/autovyn/account/payout/ExcelImport",
          },
          {
            title: "Pending PreInvoice |",
            key: "1.2.14",
            url: "/autovyn/account/payout/payoutpreinvoice",
          },
          {
            title: "Pending Invoice |",
            key: "1.2.5",
            url: "/autovyn/account/payout/payoutinvoicepending",
          },
          {
            title: "Pending Payout |",
            key: "1.2.6",
            url: "/autovyn/account/payout/payoutpaymentpending",
          },
          {
            title: "Payout Received |",
            key: "1.2.7",
            url: "/autovyn/account/payout/payoutpaymentreceived",
          },

          {
            title: "Finance Report |",
            key: "1.2.8",
            url: "/autovyn/account/payout/payoutreport",
          },
          {
            title: "Master Report |",
            key: "1.2.15",
            url: "/autovyn/account/payout/FlDP",
          },
          {
            title: "Variance Report |",
            key: "1.2.11",
            url: "/autovyn/account/payout/variancereport",
          },
          {
            title: "Payout Report(Channel Wise) |",
            key: "1.2.16",
            url: "/autovyn/account/payout/payoutreportsegment",
          },
        ],
      },
      {
        title: "Petty Cash |",
        key: "1.4",
        url: "#",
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
        url: "#",
        children: [
          {
            title: "Create Budget |",
            key: "1.6.1",
            url: "/autovyn/payroll/budgeting",
          },
          {
            title: "Budget DashBoard |",
            key: "1.6.2",
            url: "/autovyn/payroll/budgeting/budgetDashboard",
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
      {
        title: "Fuel Management |",
        key: "1.7",
        url: "#",
        children: [
          {
            title: "New Car Fuel Slip |",
            key: "1.7.1",
            url: "/autovyn/account/newcarfuelslip",
          },
          {
            title: "Branch Master |",
            key: "1.7.2",
            url: "/autovyn/account/branchmaster",
          },
          {
            title: "Demo Car Master |",
            key: "1.7.3",
            url: "/autovyn/account/democarmaster",
          },
          {
            title: "Demo Car Fuel Slip |",
            key: "1.7.4",
            url: "/autovyn/account/democarfuelslip",
          },
          {
            title: "Demo Car Slip Print |",
            key: "1.7.5",
            url: "/autovyn/account/democarslipprint",
          },
          {
            title: "Inter Branch Slip |",
            key: "1.7.6",
            url: "/autovyn/account/interbranchslip",
          },
          {
            title: "Inter Branch Print |",
            key: "1.7.7",
            url: "/autovyn/account/interbranchprint",
          },
          {
            title: "Fuel Slip Register |",
            key: "1.7.8",
            url: "/autovyn/account/report",
          },
          {
            title: "Fuel Slip Re-Print |",
            key: "1.7.9",
            url: "/autovyn/account/fuelSlipRePrint",
          },
          // {
          //   title: "DemoCar Master Excel Import",
          //   key: "1.7.10",
          //   url: "/autovyn/account/ExcelImportDemoCar",
          // },
        ],
      },
      {
        title: "Payment's |",
        key: "1.8",
        url: "#",
        children: [
          {
            title: "Vendor Payment |",
            key: "1.8.1",
            url: "/autovyn/account/Api_Banking",
          },
          {
            title: "Bank Statement |",
            key: "1.8.2",
            url: "/autovyn/account/BankStatement",
          },
          {
            title: "Self Bank transfer |",
            key: "1.8.3",
            url: "/autovyn/account/SelfBankTrf",
          },
          {
            title: "Corporate Credit Card |",
            key: "1.8.4",
            url: "/autovyn/account/Corp_Credit_Card",
          },
          {
            title: "HSBC transfer |",
            key: "1.8.5",
            url: "/autovyn/account/hsbc_payment",
          },
          {
            title: "MSIL Payment |",
            key: "1.8.6",
            url: "/autovyn/account/Msil_Payment",
          },
          {
            title: "Quick Vendor Payment |",
            key: "1.8.7",
            url: "/autovyn/account/quickVendorPymt",
          },
          {
            title: "Balance summary |",
            key: "1.8.8",
            url: "/autovyn/account/BalanceCheck",
          },
          {
            title: "Balance Trf to CC |",
            key: "1.8.9",
            url: "/autovyn/account/ManyToOneSelfTrf",
          },
          {
            title: "CC to Others |",
            key: "1.8.10",
            url: "/autovyn/account/CcToOtherTrf",
          },
        ],
      },
      {
        title: "Ledger Master |",
        key: "1.9",
        url: "#",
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
        url: "#",
        children: [
          {
            title: "Voucher Master |",
            key: "1.10.1",
            url: "/autovyn/account/VoucherMaster",
          },
        ],
      },
      {
        title: "Booking Refund |",
        key: "1.11",
        url: "#",
        children: [
          {
            title: "Booking |",
            key: "1.11.1",
            url: "/autovyn/account/bookingpage",
          },
          {
            title: "Approver Grid |",
            key: "1.11.2",
            url: "/autovyn/account/approverGrid",
          },
          {
            title: "Branch Wise Report |",
            key: "1.11.3",
            url: "/autovyn/account/branchReport",
          },
          {
            title: "Refund Report |",
            key: "1.11.4",
            url: "/autovyn/account/refundreport",
          },
        ],
      },
      {
        title: "Inventory Management |",
        key: "1.13",
        url: "#",
        children: [
          {
            title: "Vendor Masters |",
            key: "1.13.1",
            url: "/autovyn/account/inventory",
          },
          {
            title: "View Item Master |",
            key: "1.13.2",
            url: "/autovyn/account/inventory/ItemViewMaster",
          },
          {
            title: "Item Master |",
            key: "1.13.3",
            url: "/autovyn/account/inventory/itemMaster",
          },
          {
            title: "Items Excel Import |",
            key: "1.13.4",
            url: "/autovyn/account/inventory/itemMasterExcel",
          },
          {
            title: "Purchase Entry |",
            key: "1.13.5",
            url: "/autovyn/account/inventory/purchase",
          },
          {
            title: "Sale Entry |",
            key: "1.13.6",
            url: "/autovyn/account/inventory/sale",
          },
          {
            title: "Purchase View |",
            key: "1.13.7",
            url: "/autovyn/account/inventory/view",
          },
          {
            title: "Sale View |",
            key: "1.13.9",
            url: "/autovyn/account/inventory/viewSale",
          },
          {
            title: "Item Wise Transaction |",
            key: "1.13.8",
            url: "/autovyn/account/inventory/ItemWiseTransaction",
          },
          {
            title: "Cancel Entry |",
            key: "1.13.10",
            url: "/autovyn/account/inventory/entryCancel",
          },
          {
            title: "Stock Transfer - Out |",
            key: "1.13.11",
            url: "/autovyn/account/inventory/Trfout",
          },
          {
            title: "Stock Transfer - In |",
            key: "1.13.12",
            url: "/autovyn/account/inventory/TrfIn",
          },
          {
            title: "Item Ledger View |",
            key: "1.13.13",
            url: "/autovyn/account/inventory/ItemLedgerView",
          },
        ],
      },
      {
        title: "Daily Cash Updation |",
        key: "1.14",
        url: "#",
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
    ],
  },
  {
    title: "Payroll",
    url: "#",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaUsers size={30} className="" title="Payroll" />
      </div>
    ),
    key: "2",
    children: [
      {
        title: "Payroll |",
        key: "2.1",
        url: "/autovyn/payroll/",
        children: [
          {
            title: "ARS |",
            key: "2.1.1",
            url: "/autovyn/payroll/ARS",
          },
          {
            title: "Employee Summery View |",
            key: "2.1.13",
            url: "/autovyn/payroll/RoasterCreation",
          },
          {
            title: "Employeemaster |",
            key: "2.1.2",
            url: "/autovyn/payroll/empmaster",
          },
          {
            title: "Employee View |",
            key: "2.1.12",
            url: "/autovyn/payroll/employeeView",
          },

          {
            title: "Mini Employeemaster |",
            key: "2.1.3",
            url: "/autovyn/payroll/miniempmaster",
          },
          {
            title: "Letter Creator |",
            key: "2.1.8",
            url: "/autovyn/payroll/lettercreator",
          },
          {
            title: "Letter |",
            key: "2.1.4",
            url: "/autovyn/payroll/letter",
          },
          {
            title: "Excel Import |",
            key: "2.1.5",
            url: "/autovyn/payroll/ExcelImport",
          },
          {
            title: "Excel Import Mini |",
            key: "2.1.6",
            url: "/autovyn/payroll/ExcelImportmini",
          },
          {
            title: "Salary Import |",
            key: "2.1.7",
            url: "/autovyn/payroll/SalaryImport",
          },
          {
            title: "Reports |",
            key: "2.1.9",
            url: "/autovyn/payroll/payrollReports",
          },
          {
            title: "Employee Deduction |",
            key: "2.1.10",
            url: "/autovyn/payroll/Empded",
          },
          {
            title: "Employee Ded. View |",
            key: "2.1.11",
            url: "/autovyn/payroll/Empdedtable",
          },
          {
            title: "Employee Disburshment |",
            key: "2.1.14",
            url: "/autovyn/payroll/Emp_Disburshment",
          },
        ],
      },
      {
        title: "Loan/Advance |",
        key: "2.2",
        url: "/autovyn/payroll/loan",
        children: [
          {
            title: "Advance Request |",
            key: " 2.2.1",
            url: "/autovyn/payroll/loan",
          },
          {
            title: "Approver 1 |",
            key: "2.2.2 ",
            url: "/autovyn/payroll/loan/aprover1",
          },
          {
            title: "Approver 2 |",
            key: "2.2.3 ",
            url: "/autovyn/payroll/loan/aprover2",
          },
          {
            title: "Approver 3 |",
            key: "2.2.4 ",
            url: "/autovyn/payroll/loan/aprover3",
          },
          {
            title: "Accounts View |",
            key: "2.2.5 ",
            url: "/autovyn/payroll/loan/accounts",
          },
          {
            title: "Employee Details |",
            key: "2.2.6 ",
            url: "/autovyn/payroll/loan/empdetails",
          },
        ],
      },
      {
        title: "Masters |",
        key: "2.4",
        url: "/autovyn/payroll",
        children: [
          {
            title: "Master |",
            key: " 2.4.1",
            url: "/autovyn/payroll/hrmaster",
          },
          {
            title: "Employee Deduction |",
            key: " 2.4.2",
            url: "/autovyn/payroll/Empded",
          },
          {
            title: "View Duductions |",
            key: "2.4.3 ",
            url: "/autovyn/payroll/Empdedtable",
          },
          {
            title: "Group Master |",
            key: "2.4.4 ",
            url: "/autovyn/payroll/Groupmaster",
          },
          {
            title: "Mispunch Reason |",
            key: "2.4.5",
            url: "/autovyn/payroll/hrmaster/MispunchReason",
          },
          {
            title: "Insurane Master |",
            key: "2.4.6",
            url: "/autovyn/payroll/hrmaster/InsuranceMaster",
          },
        ],
      },
      {
        title: "Interview |",
        key: "2.5",
        url: "/autovyn/payroll/employeedashboard",
        children: [
          {
            title: "Hr Form |",
            key: " 2.5.1",
            url: "/autovyn/payroll/interview/hrform",
          },
          {
            title: "",
            key: " 2.5.2",
            url: "/autovyn/payroll/interview/zoom",
          },
          {
            title: "Candidate Registration |",
            key: " 2.5.3",
            url: "/autovyn/payroll/interview",
          },
          {
            title: "Resume Bank |",
            key: " 2.5.4",
            url: "/autovyn/payroll/interview/ResumeBank",
          },
          {
            title: "Shortlisted Applications |",
            key: " 2.5.5",
            url: "/autovyn/payroll/interview/shortlistapplication",
          },
          {
            title: "Interview Scheduling |",
            key: " 2.5.7",
            url: "/autovyn/payroll/interview/interviewscheduling",
          },
          {
            title: "QRCode |",
            key: " 2.5.6",
            url: "/autovyn/payroll/interview/QRcode",
          },
        ],
      },
      {
        title: "Attendance |",
        key: "2.6",
        url: "/autovyn/payroll/attendance |",
        children: [
          {
            title: "Attendance Calender |",
            key: " 2.6.1",
            url: "/autovyn/payroll/attendance",
          },
          {
            title: "Mispunch Request |",
            key: " 2.6.2",
            url: "/autovyn/payroll/mispunch",
          },
          {
            title: "Mispunch Approve Grid |",
            key: " 2.6.3",
            url: "/autovyn/payroll/mispunchapprove",
          },
          {
            title: "Reports |",
            key: " 2.6.4",
            url: "/autovyn/payroll/attdencereport",
          },
          {
            title: "Punching |",
            key: " 2.6.5",
            url: "/autovyn/payroll/addattendance",
          },
          {
            title: "Punching Approval |",
            key: " 2.6.6",
            url: "/autovyn/payroll/addattendance/Approval",
          },
          {
            title: "Leave Request |",
            key: " 2.6.7",
            url: "/autovyn/payroll/leaveRequest",
          },
          {
            title: "Leave Approve Grid |",
            key: " 2.6.8",
            url: "/autovyn/payroll/leaveApprove",
          },
          {
            title: "Attendance Register |",
            key: " 2.6.9",
            url: "/autovyn/payroll/selfAttendance",
          },
          {
            title: "Salary Slip |",
            key: " 2.6.10",
            url: "/autovyn/payroll/SalarySlip",
          },
          {
            title: "Day Attendance |",
            key: " 2.6.11",
            url: "/autovyn/payroll/DayAttendance",
          },

          {
            title: "Self Salary Slip |",
            key: " 2.6.12",
            url: "/autovyn/payroll/SelfSalarySlip",
          },
        ],
      },
      {
        title: "Employee Gatepass |",
        key: "2.7",
        url: "/autovyn/payroll/empgatepass",
        children: [
          {
            title: "Gatepass Request |",
            key: " 2.7.1",
            url: "/autovyn/payroll/empgatepass",
          },
          {
            title: "Gatepass Approval |",
            key: " 2.7.2",
            url: "/autovyn/payroll/gatepassapprove",
          },
          {
            title: "Guard View |",
            key: " 2.7.3",
            url: "/autovyn/payroll/guardview",
          },
        ],
      },
      {
        title: "Employee Hiraricy |",
        key: "2.8",
        url: "/autovyn/payroll/EmployeeHiraricy",
        children: [
          {
            title: "Employee Hiraricy |",
            key: " 2.8.1",
            url: "/autovyn/payroll/EmployeeHiraricy",
          },
        ],
      },
      {
        title: "Travelexp |", //Employee Hiraricy
        key: "2.9",
        url: "/autovyn/payroll/Travelexp",
        children: [
          {
            title: "Addtravelexp |",
            key: " 2.9.1",
            url: "/autovyn/payroll/addtravelexp",
          },
          {
            title: "MySelf |",
            key: " 2.9.2",
            url: "/autovyn/payroll/MySelf",
          },
          {
            title: "Team |",
            key: " 2.9.3",
            url: "/autovyn/payroll/Team",
          },
        ],
      },
      {
        title: "Demo GatePass |",
        key: "2.10",
        url: "/autovyn/payroll/DemoGatePass",
        children: [
          {
            title: "Demo Car Master |",
            key: " 2.10.5",
            url: "/autovyn/payroll/DemoGatePass/DemoCarMaster",
          },
          {
            title: "DemoCar Master Excel Import |",
            key: "2.10.9",
            url: "/autovyn/account/ExcelImportDemoCar",
          },
          {
            title: "Dashboard Window |",
            key: " 2.10.1",
            url: "/autovyn/payroll/DemoGatePass/DashboardWindow",
          },
          {
            title: "DemoGatepass Request |",
            key: " 2.10.2",
            url: "/autovyn/payroll/DemoGatePass",
          },
          {
            title: "DemoGatepass Approval |",
            key: " 2.10.3",
            url: "/autovyn/payroll/DemoGatePass/approvergrid",
          },
          {
            title: "Guard View |",
            key: " 2.10.4",
            url: "/autovyn/payroll/DemoGatePass/GuardView",
          },
          {
            title: "Report |",
            key: " 2.10.6",
            url: "/autovyn/payroll/DemoGatePass/Report",
          },
          {
            title: "Ride Wise Report |",
            key: " 2.10.7",
            url: "/autovyn/payroll/DemoGatePass/Report/RideWiseReport",
          },
          {
            title: "Update In/Out Km |",
            key: " 2.10.8",
            url: "/autovyn/payroll/DemoGatePass/Report/UpdateInOutKm",
          },
        ],
      },
      {
        title: "Expense Mng't |",
        key: "2.11",
        url: "",
        children: [
          {
            title: "View Expense |",
            key: "2.11.1",
            url: "/autovyn/expense/viewExpense",
          },
          {
            title: "Add Expense |",
            key: "2.11.2",
            url: "/autovyn/expense/addExpense",
          },
          {
            title: "Approve Expense |",
            key: "2.11.3",
            url: "/autovyn/expense/approveExpense",
          },
          {
            title: "Add Template |",
            key: "2.11.4",
            url: "/autovyn/expense/addTemplate",
          },
          {
            title: "Location Wise Report |",
            key: "2.11.6",
            url: "/autovyn/expense/ExpenseReport",
          },
          {
            title: "DashBoard |",
            key: "2.11.5",
            url: "/autovyn/expense/expensedashboard",
          },
          {
            title: "Add Budget |",
            key: "2.11.7",
            url: "/autovyn/expense/addBudget",
          },
          {
            title: "Template Wise Report |",
            key: "2.11.8",
            url: "/autovyn/expense/TemplateWiseReport",
          },
        ],
      },
      {
        title: "TDS |",
        key: "2.12",
        url: "",
        children: [
          {
            title: "TDS |",
            key: "2.12.1",
            url: "/autovyn/payroll/Tds",
          },
        ],
      },
      {
        title: "Exit Process |",
        key: "2.13",
        url: "#",
        children: [
          {
            title: "Employee Self Exit |",
            key: " 2.13.1",
            url: "/autovyn/payroll/EmployeeExitProcess/EmployeeSelfExit",
          },

          {
            title: "Hod View |",
            key: " 2.13.2",
            url: "/autovyn/payroll/EmployeeExitProcess/HodView",
          },
          {
            title: "",
            key: " 2.13.3",
            url: "/autovyn/payroll/EmployeeExitProcess/HodForm",
          },
          {
            title: "",
            key: " 2.13.4",
            url: "/autovyn/payroll/EmployeeExitProcess/NewEmployeeExit(HOD)",
          },
          {
            title: "HR View |",
            key: " 2.13.5",
            url: "/autovyn/payroll/EmployeeExitProcess/HrView",
          },
          {
            title: "",
            key: " 2.13.6",
            url: "/autovyn/payroll/EmployeeExitProcess/NewEmployeeExit(HR)",
          },
          {
            title: "Ceo View |",
            key: " 2.13.7",
            url: "/autovyn/payroll/EmployeeExitProcess/CeoView",
          },
        ],
      },
      {
        title: "WishWell |",
        key: "2.14",
        url: "#",
        children: [
          {
            title: "WishWell |",
            key: " 2.14.1",
            url: "/autovyn/payroll/wishwell",
          },
        ],
      },
    ],
  },
  {
    title: "Insurance",
    url: "#",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaShieldAlt size={30} className="" title="Insurance" />
      </div>
    ),
    key: "3",
    children: [
      {
        title: "Entry Section |",
        key: "3.1",
        url: "#",
        children: [
          {
            title: "LEAD Import |",
            key: "3.1.1",
            url: "/autovyn/insurance/insurance",
          },
          {
            title: "Manual Entry |",
            key: "3.1.2",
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
        url: "#",
        children: [
          {
            title: "SET CRE Target |",
            key: "3.2.1",
            url: "/autovyn/insurance/insurance/creview",
          },
          {
            title: "Reassign Leads To Cre |",
            key: "3.2.2",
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
        url: "#",
        children: [
          {
            title: "Lead Entry |",
            key: "3.4.1",
            url: "/autovyn/insurance/insurance/insuranceview",
          },
          {
            title: "Payment Details Entry |",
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
        url: "#",
        children: [
          {
            title: "View All Entry |",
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
            url: "/autovyn/insurance/insurance/cancleleads",
          },
        ],
      },
      {
        title: "Dashboards |",
        key: "3.3",
        url: "#",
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
        url: "#",
        children: [
          {
            title: "Reports |",
            key: "3.6.1",
            url: "/autovyn/insurance/insurance/reports",
          },
        ],
      },
    ],
  },
  {
    title: "Service",
    url: "#",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaTools size={30} className="" title="Service" />
      </div>
    ),
    key: "4",
    children: [
      {
        title: "Service Offer |",
        key: "4.1",
        url: "",
        children: [
          {
            title: "Offer Master |",
            key: "4.1.1",
            url: "/autovyn/service/serviceOffers/offerMaster",
          },
          {
            title: "Customer Excel Import |",
            key: "4.1.2",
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
      {
        title: "Bodyshop Claim |",
        key: "4.2",
        url: "",
        children: [
          {
            title: "Vehicle Entry |",
            key: "4.2.1",
            url: "/autovyn/service/bodyShopClaim",
          },
          {
            title: "View |",
            key: "4.2.2",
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
        title: "Parts Tracker |",
        key: "4.3",
        url: "",
        children: [
          {
            title: "Holdup Report |",
            key: "4.3.1",
            url: "/autovyn/service/BodyShopReports",
          },
          {
            title: "Customer Part Order |",
            key: "4.3.2",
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
        url: "",
        children: [
          {
            title: "Minimum Stock Import |",
            key: "4.4.1",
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
        url: "",
        children: [
          {
            title: "In Service Form |",
            key: "4.5.1",
            url: "/autovyn/service/PicknDropCollection/InService",
          },
          {
            title: "In Service View |",
            key: "4.5.2",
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
        title: "Employee Month Report |",
        key: "4.6",
        url: "",
        children: [
          {
            title: "Employee Month Report |",
            key: "4.6.1",
            url: "/autovyn/service/EmpMonthReport",
          },
        ],
      },
    ],
  },
  {
    title: "True Value",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaBalanceScale size={30} className="" title="True Value" />
      </div>
    ),
    url: "#",
    key: "5",
    children: [
      {
        title: "TrueValue Dms |",
        key: "5.1",
        url: "#",
        children: [
          {
            title: "Dms Main |",
            key: "5.1.1",
            url: "/autovyn/truevalue/dmsmain",
          },
          {
            title: "Pending Purchase |",
            key: "5.1.2",
            url: "/autovyn/truevalue/pendingPurchase",
          },
          {
            title: "Pending Sale |",
            key: "5.1.3",
            url: "/autovyn/truevalue/pendingSale",
          },
          {
            title: "Non Delivered |",
            key: "5.1.4",
            url: "/autovyn/truevalue/nonDelivered",
          },
          {
            title: "Delivered |",
            key: "5.1.5",
            url: "/autovyn/truevalue/delivered",
          },
          {
            title: "Approver Grid |",
            key: "5.1.6",
            url: "/autovyn/truevalue/approverDms",
          },
        ],
      },
      {
        title: "TrueValue Manual |",
        key: "5.2",
        url: "#",
        children: [
          {
            title: "Purchase Enquiry |",
            key: "5.2.14",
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
            url: "/autovyn/truevalue/approverPurchase",
          },
          {
            title: "Purchase Unpost |",
            key: "5.2.12",
            url: "/autovyn/truevalue/unPostedPurchase",
          },
          {
            title: "Manual Main |",
            key: "5.2.1",
            url: "/autovyn/truevalue/manualmain",
          },
          {
            title: "Stock TV Car |",
            key: "5.2.2",
            url: "/autovyn/truevalue/pending",
          },
          {
            title: "Non Delivered |",
            key: "5.2.3",
            url: "/autovyn/truevalue/nonDeliveredm",
          },
          {
            title: "Delivered |",
            key: "5.2.4",
            url: "/autovyn/truevalue/deliveredm",
          },
          {
            title: "Approver Grid |",
            key: "5.2.5",
            url: "/autovyn/truevalue/approver",
          },
          {
            title: "Dashboard |",
            key: "5.2.6",
            url: "/autovyn/truevalue/dashboard",
          },
          {
            title: "Purchase Register |",
            key: "5.2.7",
            url: "/autovyn/truevalue/purReport",
          },
          {
            title: "Sale Register |",
            key: "5.2.8",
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
            url: "/autovyn/truevalue/stockReport",
          },
          {
            title: "ICM Register |",
            key: "5.2.11",
            url: "/autovyn/truevalue/icmRegisterSalesD",
          },
          {
            title: "Sale Summary |",
            key: "5.2.13",
            url: "/autovyn/truevalue/saleSummary",
          },
        ],
      },
    ],
  },
  {
    title: "Incentive",
    url: "#",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaBoxOpen size={30} className="" title="Incentive" />
      </div>
    ),
    key: "6",
    children: [
      {
        title: "Incentive |",
        key: "6.1",
        url: "#",
        children: [
          { title: "Master |", key: "6.1.1", url: "/autovyn/payroll/hrmaster" },
          {
            title: "Dse Master |",
            key: "6.1.8",
            url: "/autovyn/incentive/DseMaster",
          },
          {
            title: "TL Master |",
            key: "6.1.9",
            url: "/autovyn/incentive/TlMaster",
          },
          {
            title: "Master View |",
            key: "6.1.2",
            url: "/autovyn/payroll/hire",
          },
          {
            title: "DSE Master Import |",
            key: "6.1.3",
            url: "/autovyn/incentive/dseExcelImport",
          },
          {
            title: "TL Master Import |",
            key: "6.1.4",
            url: "/autovyn/incentive/tlExcelImport",
          },
          {
            title: "Incentive Policy |",
            key: "6.1.10",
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
            url: "/autovyn/incentive/trueValueImport",
          },
          {
            title: "New Car Payout |",
            key: "6.1.7",
            url: "/autovyn/incentive/NewCarPayout",
          },
        ],
      },
    ],
  },
  {
    title: "Asset",
    url: "/autovyn/asset/processflow",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <AiOutlineAudit size={30} className="" title="Asset" />
      </div>
    ),
    key: "7",
    children: [
      {
        title: "Masters |",
        key: "7.1",
        url: "#",
        children: [
          {
            title: "Process Flow |",
            key: "7.1.6",
            url: "/autovyn/asset/processflow",
          },
          {
            title: "Fixed Asset Masters |",
            key: "7.1.1",
            url: "/autovyn/asset",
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
        url: "#",
        children: [
          {
            title: "All Asset View |",
            key: "7.2.1",
            url: "/autovyn/asset/allassetview",
          },

          {
            title: "Stock View |",
            key: "7.2.3",
            url: "/autovyn/asset/stockview",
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
        url: "#",
        children: [
          {
            title: "Employee Asset Request |",
            key: "7.3.1",
            url: "/autovyn/asset/assetissue",
          },
          {
            title: "Employee Asset Request Approval |",
            key: "7.3.2",
            url: "/autovyn/asset/assetissue/assetissueapproval",
          },
          {
            title: "Employee Asset Allocation |",
            key: "7.3.3",
            url: "/autovyn/asset/assetissue/StoreManager",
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
        url: "#",
        children: [
          {
            title: "Asset Branch Transfer Request |",
            key: "7.6.1",
            url: "/autovyn/asset/branchtransfer",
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
        url: "#",
        children: [
          {
            title: "Asset Pooling |",
            key: "7.11.1",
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
        url: "#",
        children: [
          {
            title: "Employee Asset Service Request |",
            key: "7.9.2",
            url: "/autovyn/asset/assetservice/EmployeeAssetService",
          },
          {
            title: "Asset Service Approval |",
            key: "7.9.3",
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
        url: "#",
        children: [
          {
            title: "Create Reminder |",
            key: "7.10.1",
            url: "/autovyn/asset/assetreminder/addreminder",
          },
        ],
      },
      {
        title: "DashBoards |",
        key: "7.7",
        url: "#",
        children: [
          {
            title: "Asset Stock Dashboard |",
            key: "7.7.1",
            url: "/autovyn/asset/AssetDashboard",
          },
          {
            title: "Asset Issue Dashboard |",
            key: "7.7.2",
            url: "/autovyn/asset/AssetIssueDashboard",
          },
        ],
      },
      {
        title: "Report |",
        key: "7.8",
        url: "#",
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
          },
          {
            title: "Location Wise Asset |",
            key: "7.8.3",
            url: "/autovyn/asset/Reports/LocationWise",
          },
          {
            title: "Asset Wise |",
            key: "7.8.4",
            url: "/autovyn/asset/Reports/AssetDetails",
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
    url: "/autovyn/asset/PurchaseProcessFlow",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <IoCart size={38} className="" title="Purchase" />
      </div>
    ),
    key: "12",
    children: [
      {
        title: "Purchase Request |",
        key: "12.1",
        url: "#",
        children: [
          {
            title: "Process Flow |",
            key: "12.1.5",
            url: "/autovyn/asset/PurchaseProcessFlow",
          },
          {
            title: "Purchase Request |",
            key: "12.1.1",
            url: "/autovyn/asset/AssetRequest",
          },
          {
            title: "Purchase Request View |",
            key: "12.1.2",
            url: "/autovyn/asset/AssetRequestView",
          },
          {
            title: "Purchase Inventory Approval |",
            key: "12.1.3",
            url: "/autovyn/asset/PurchaseInventoryApproval",
          },
          {
            title: "Special Purchase Inventory Approval |",
            key: "12.1.6",
            url: "/autovyn/asset/SpecialPurchaseInventoryApproval",
          },
          {
            title: "Purchase Request To Order |",
            key: "12.1.4",
            url: "/autovyn/asset/AssetRequestToOrder",
          },
        ],
      },
      {
        title: "Purchase Order |",
        key: "12.2",
        url: "#",
        children: [
          {
            title: "Create Purchase Order |",
            key: "12.2.1",
            url: "/autovyn/asset/purchaseorder",
          },
          {
            title: "Edit Purchase Order |",
            key: "12.2.2",
            url: "/autovyn/asset/viewpurchaseorder",
          },
          {
            title: "Purchase Order Approval |",
            key: "12.2.3",
            url: "/autovyn/asset/purchaseapproval",
          },
          {
            title: "All Purchase Order View |",
            key: "12.2.4",
            url: "/autovyn/asset/PurchaseView",
          },
          {
            title: "Back Order View |",
            key: "12.2.5",
            url: "/autovyn/asset/backOrders",
          },
        ],
      },
      {
        title: "Purchase Entry |",
        key: "12.3",
        url: "#",
        children: [
          {
            title: "Assets Purchase Entry |",
            key: "12.3.1",
            url: "/autovyn/asset/PurchaseEntry",
          },
          {
            title: "Purchased Asset Entry |",
            key: "12.3.2",
            url: "/autovyn/asset/purchaseassetentry",
          },
          {
            title: "Purchase View |",
            key: "12.3.3",
            url: "/autovyn/asset/view",
          },
        ],
      },
    ],
  },

  {
    title: "Presale",
    url: "#",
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
        title: "Quotation",
        key: "9.1",
        url: "#",
        children: [
          {
            title: "Import Lead Excel",
            key: " 9.1.1",
            url: "/autovyn/preSales/quotation/leadexcel",
          },
          {
            title: "New Lead Mangement",
            key: " 9.1.2",
            url: "/autovyn/preSales/quotation/newlead",
          },
          {
            title: "Lead Management view",
            key: " 9.1.3",
            url: "/autovyn/preSales/quotation/leadview",
          },
          {
            title: "Lead followUp details",
            key: " 9.1.4",
            url: "/autovyn/preSales/quotation/leadfollowUp",
          },
          {
            title: "Quotation",
            key: " 9.1.5",
            url: "/autovyn/preSales/quotation/quotationform",
          },
          {
            title: "Quotation View",
            key: " 9.1.6",
            url: "/autovyn/preSales/quotation/quotationview",
          },
          {
            title: "Quotation Report ",
            key: " 9.1.7",
            url: "/autovyn/preSales/quotation/quotationReport",
          },
        ],
      },
      {
        title: "Booking Allotment |",
        key: "9.2",
        url: "#",
        children: [
          {
            title: "Stock Allotment |",
            key: "9.2.5",
            url: "/autovyn/preSales/bookingAllotment/StockAllotment",
          },
          {
            title: "Booking Data |",
            key: "9.2.1",
            url: "/autovyn/preSales/bookingAllotment/bookingData",
          },
          {
            title: "Chassis Wise Allotment |",
            key: "9.2.2",
            url: "/autovyn/preSales/bookingAllotment/allotmentDetails",
          },
          {
            title: "Vehicle Details |",
            key: "9.2.3",
            url: "/autovyn/preSales/bookingAllotment/vehicleDetails",
          },
          {
            title: "Approver Grid |",
            key: "9.2.4",
            url: "/autovyn/preSales/bookingAllotment/approvergrid",
          },
        ],
      },
      {
        title: "New Vehicle Delivery Tracker |",
        key: "9.4",
        url: "#",
        children: [
          {
            title: "Entry |",
            key: "9.4.1",
            url: "/autovyn/preSales/icmTracker",
          },
          {
            title: "View |",
            key: "9.4.2",
            url: "/autovyn/preSales/icmTracker/vehicleView",
          },
          {
            title: "Delivery View |",
            key: "9.4.3",
            url: "/autovyn/preSales/icmTracker/DeliveryView",
          },
          {
            title: "Report |",
            key: "9.4.4",
            url: "/autovyn/preSales/icmTracker/Report",
          },
        ],
      },
      {
        title: "Daily Task Manager |",
        key: "9.5",
        url: "#",
        children: [
          {
            title: "Daily Task |",
            key: " 9.5.1",
            url: "/autovyn/preSales/DailyTaskManager",
          },

          {
            title: "Manager View |",
            key: " 9.5.2",
            url: "/autovyn/preSales/DailyTaskManager/ManagerView",
          },
        ],
      },
      {
        title: "New Car Audit |",
        key: "9.6",
        url: "#",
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
        ],
      },
      {
        title: "Doc Management |",
        key: "9.7",
        url: "#",
        children: [
          {
            title: "Upload |",
            key: "9.7.1",
            url: "/autovyn/preSales/DocManagement",
          },
          {
            title: "View |",
            key: "9.7.2",
            url: "/autovyn/preSales/DocManagement/DocView",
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
        title: "Payment Tracker |",
        key: "9.9",
        url: "/autovyn/preSales/Payment_Tracker",
        children: [
          {
            title: "Add Payment |",
            key: "9.9.1",
            url: "/autovyn/preSales/Payment_Tracker",
          },
          {
            title: "Approver Grid |",
            key: "9.9.2",
            url: "/autovyn/preSales/Payment_Tracker/Approver_Grid",
          },
          {
            title: "Dashboard |",
            key: "9.9.3",
            url: "/autovyn/preSales/Payment_Tracker/dashboard",
          },
        ],
      },
      {
        title: "Deal Sheet |",
        key: "9.10",
        url: "/autovyn/preSales/Deal_Sheet",
        children: [
          {
            title: "Deal Sheet |",
            key: "9.10.1",
            url: "/autovyn/preSales/Deal_Sheet",
          },
          {
            title: "My Deals |",
            key: "9.10.2",
            url: "/autovyn/preSales/Deal_Sheet/MyDeals",
          },
          {
            title: "Price List Import |",
            key: "9.10.3",
            url: "/autovyn/preSales/Deal_Sheet/Price_List_Import",
          },
          {
            title: "Maruti Offers Import |",
            key: "9.10.8",
            url: "/autovyn/preSales/Deal_Sheet/Maruti_Offers_Import",
          },
          {
            title: "Discount Paramters |",
            key: "9.10.4",
            url: "/autovyn/preSales/Deal_Sheet/discount_parameters",
          },
          {
            title: "Maruti Offers |",
            key: "9.10.5",
            url: "/autovyn/account/discount/Maruti_Offers",
          },
          {
            title: "Approver Grid |",
            key: "9.10.6",
            url: "/autovyn/preSales/Deal_Sheet/Approver_Grid",
          },
          {
            title: "Insurance Partner |",
            key: "9.10.7",
            url: "/autovyn/preSales/Deal_Sheet/Insurance_Partner",
          },
        ],
      },
      {
        title: "Report_of_Comparision |",
        key: "9.11",
        url: "/autovyn/preSales/Report_of_Comparision",
        children: [
          {
            title: "Report of Comparision |",
            key: "9.11.1",
            url: "/autovyn/preSales/Report_of_Comparision",
          },
        ],
      },
      {
        title: "Manual GetPass |",
        key: "9.12",
        url: "/autovyn/preSales/Manual_GetPass",
        children: [
          {
            title: "Manual GetPass |",
            key: "9.12.1",
            url: "/autovyn/preSales/Manual_GetPass",
          },
          {
            title: " View Manual GetPass |",
            key: "9.12.2",
            url: "/autovyn/preSales/Manual_GetPass/GatePassView",
          },
        ],
      },
      {
        title: "Honda |",
        key: "9.13",
        url: "/autovyn/preSales/Auto_wheels/Autowheels_Import",
        children: [
          {
            title: "Sale Register Import  (Sales)|",
            key: "16.1.1",
            url: "/autovyn/preSales/Auto_wheels/Sales_Import",
          },
          {
            title: "Sale Register Import (WorkShop) |",
            key: "16.1.6",
            url: "/autovyn/preSales/Auto_wheels/Workshop_Import",
          },
          {
            title: "AMC Import |",
            key: "9.13.2",
            url: "/autovyn/preSales/Auto_wheels/AMC_Import",
          },
          {
            title: "Ew Import |",
            key: "9.13.3",
            url: "/autovyn/preSales/Auto_wheels/EW_Import",
          },
          {
            title: "Price List Import |",
            key: "9.13.4",
            url: "/autovyn/preSales/Auto_wheels/Price_List",
          },
          {
            title: "Purchase Import |",
            key: "9.13.5",
            url: "/autovyn/preSales/Auto_wheels/Purchase_Import",
          },
        ],
      },
    ],
  },
  {
    title: "MGA",
    url: "/autovyn/MGA/MGAApproval/Processflow",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <GrUserAdmin size={34} className="" title="Presale" /> */}
        <IoIdCard size={38} className="" title="MGA" />
        {/* <FaCar size={34} className="" title="Presale" /> */}
      </div>
    ),
    key: "10",
    children: [
      {
        title: "MGA Approval (Post Delivery)",
        key: "10.1.1",
        url: "#",
        children: [
          {
            title: "Process Flow |",
            key: "10.1.6",
            url: "/autovyn/MGA/MGAApproval/Processflow",
          },
          {
            title: "MGA Request Form |",
            key: "10.1.2",
            url: "/autovyn/MGA/MGAApproval",
          },
          {
            title: "MGA View |",
            key: "10.1.3",
            url: "/autovyn/MGA/MGAApproval/MGAView",
          },
          {
            title: "MGA Approval |",
            key: "10.1.4",
            url: "/autovyn/MGA/MGAApproval/ApproverGrid",
          },
          {
            title: "MGA Details |",
            key: "10.1.5",
            url: "/autovyn/MGA/MGAApproval/MGADetails",
          },
          {
            title: "MGA Update |",
            key: "10.1.8",
            url: "/autovyn/MGA/MGAApproval/MGAUpdate",
          },
          {
            title: "Report |",
            key: "10.1.7",
            url: "/autovyn/MGA/MGAApproval/Reports",
          },
          {
            title: "Dashboard |",
            key: "10.1.9",
            url: "/autovyn/MGA/MGAApproval/Dashboards",
          },
        ],
      },
    ],
  },
  {
    title: "Dashboard",
    url: "#",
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
        title: "Sales Dashboards |",
        key: "11.1",
        url: "#",
        children: [
          {
            title: "Sales Dashboard |",
            key: "11.1.2",
            url: "/autovyn/dashboards/sales",
          },
          {
            title: "Model Wise Sales Dashboard |",
            key: "11.1.4",
            url: "/autovyn/dashboards/modelwisesales",
          },
          {
            title: "Discount Dashboard |",
            key: "11.1.3",
            url: "/autovyn/dashboards/discount",
          },
          {
            title: "Discount Dashboard ( LY vs CY ) |",
            key: "11.1.1",
            url: "/autovyn/dashboards/discountdashboard",
          },
          {
            title: "Stock vs Booking |",
            key: "11.1.5",
            url: "/autovyn/dashboards/stockandbooking",
          },
          {
            title: "New Car Sale Report |",
            key: "11.1.6",
            url: "/autovyn/dashboards/NewCarSaleReport",
          },
          {
            title: "Vahan Excel Import |",
            key: "11.1.7",
            url: "/autovyn/dashboards/Vahan_Excel_Import",
          },
          {
            title: "Vahan Pending List |",
            key: "11.1.8",
            url: "/autovyn/dashboards/Vahan_Pending_List",
          },
          {
            title: "Stock View |",
            key: "11.1.9",
            url: "/autovyn/dashboards/stock_view",
          },
          {
            title: "Quantative Dashboard |",
            key: "11.1.10",
            url: "/autovyn/dashboards/Quantative_Dashboard",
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
        ],
      },
      {
        title: "Workshop Dashboards |",
        key: "11.2",
        url: "#",
        children: [
          {
            title: "Dashboard |",
            key: "11.2.4",
            url: "/autovyn/dashboards/workdashboard",
          },
          {
            title: "Load Dashboard  |",
            key: "11.2.1",
            url: "/autovyn/dashboards/workshopdashboard",
          },
          {
            title: "Labour Dashboard  |",
            key: "11.2.2",
            url: "/autovyn/dashboards/workshoplabour",
          },
          {
            title: "Labour Discount Dashboard |",
            key: "11.2.3",
            url: "/autovyn/dashboards/workshoplabourdiscount",
          },
          {
            title: "Spares Dashboard |",
            key: "11.2.5",
            url: "/autovyn/dashboards/workshopspares",
          },
          {
            title: "Spares Discount Dashboard |",
            key: "11.2.6",
            url: "/autovyn/dashboards/workshopsparesdiscount",
          },
          {
            title: "WorkShop Profit |",
            key: "11.2.7",
            url: "/autovyn/dashboards/Workshop_Profit",
          },
          {
            title: "WorkShop Bill Wise Profit |",
            key: "11.2.9",
            url: "/autovyn/dashboards/Workshop_BillWise_Profit",
          },
          {
            title: "Profit Margin |",
            key: "11.2.8",
            url: "/autovyn/dashboards/Profit_Margin",
          },
        ],
      },
      {
        title: "Bodyshop Dashboards |",
        key: "11.3",
        url: "#",
        children: [
          {
            title: "Dashboard |",
            key: "11.3.1",
            url: "/autovyn/dashboards/bodydashboard",
          },
          {
            title: "Load Dashboard  |",
            key: "11.3.2",
            url: "/autovyn/dashboards/bodyshopLoad",
          },
          {
            title: "Labour Dashboard  |",
            key: "11.3.3",
            url: "/autovyn/dashboards/bodyshoplabour",
          },
          {
            title: "Labour Discount Dashboard  |",
            key: "11.3.4",
            url: "/autovyn/dashboards/bodyshoplabourdiscount",
          },
          {
            title: "Spares Dashboard  |",
            key: "11.3.5",
            url: "/autovyn/dashboards/bodyshopspares",
          },
          {
            title: "Spares Discount Dashboard  |",
            key: "11.3.6",
            url: "/autovyn/dashboards/bodyshopsparesdiscount",
          },
          {
            title: "BodyShop Profit |",
            key: "11.3.7",
            url: "/autovyn/dashboards/BodyShop_Profit",
          },
          {
            title: "bodyShop Bill Wise Profit |",
            key: "11.3.9",
            url: "/autovyn/dashboards/bodyshop_BillWise_Profit",
          },
        ],
      },
      {
        title: "HRMS Dashboards |",
        key: "11.4",
        url: "#",
        children: [
          {
            title: "HRDashboard |",
            key: "11.4.1",
            url: "/autovyn/dashboards/hrdashboard",
          },
          {
            title: "Attendance|",
            key: "11.4.2",
            url: "/autovyn/dashboards/attendancedashboard",
          },
          {
            title: "Mispunch |",
            key: "11.4.3",
            url: "/autovyn/dashboards/MissPunchDashboard",
          },
          {
            title: "GatePass |",
            key: "11.4.4",
            url: "/autovyn/dashboards/GatePassDashboard",
          },
        ],
      },
      {
        title: "Other Dashboards |",
        key: "11.5",
        url: "/autovyn/dashboards/employeedashboard",
        children: [
          {
            title: "Bank Dashboard |",
            key: "11.5.1",
            url: "/autovyn/dashboards/bankDashboard",
          },
          {
            title: "Cash Dashboard |",
            key: "11.5.2",
            url: "/autovyn/dashboards/cashDashboard",
          },
          {
            title: "VAS Dashboard |",
            key: "11.5.3",
            url: "/autovyn/dashboards/vasDashboard",
          },
        ],
      },
    ],
  },
  {
    title: "Admin",
    url: "#",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <GrUserAdmin size={30} className="" title="Admin" />
      </div>
    ),
    key: "8",
    children: [
      {
        title: "Admin |",
        key: "8.1",
        url: "#",
        children: [
          {
            title: "Mini Employeemaster |",
            key: "8.1.15",
            url: "/autovyn/payroll/miniempmaster",
          },
          {
            title: "Company User Rights |",
            key: "8.1.1",
            url: "/autovyn/admin/rights",
          },
          {
            title: "User Rights |",
            key: "8.1.11",
            url: "/autovyn/admin/UserLevelRights",
          },
          {
            title: "Dealer Rights |",
            key: "8.1.10",
            url: "/autovyn/admin/DealerRights",
          },
          {
            title: "Approval Matrix |",
            key: "8.1.2",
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
            title: "MessageView |",
            key: "8.1.8",
            url: "/autovyn/admin/MessageView",
          },
          {
            title: "ApiVerification |",
            key: "8.1.9",
            url: "/autovyn/admin/ApiVerification",
          },
          {
            title: "Release Notes Form |",
            key: "8.1.12",
            url: "/autovyn/admin/release_notes",
          },
        ],
      },
      {
        title: "HRMS |",
        key: "8.2",
        url: "#",
        children: [
          {
            title: "Profile Update |",
            key: "8.2.1",
            url: "/autovyn/admin/mandatory",
          },
          {
            title: "Attendance Status |",
            key: "8.2.2",
            url: "/autovyn/admin/AttendanceStatus",
          },
        ],
      },
      {
        title: "Cost Sheet |",
        key: "8.3",
        url: "#",
        children: [
          {
            title: "ICM |",
            key: "8.3.1",
            url: "/autovyn/sales/icmCostSheet/mainPage",
          },
          {
            title: "ICM Payable Ledger Mapper |",
            key: "8.3.2",
            url: "/autovyn/sales/ICMPayableMapper",
          },
        ],
      },
      {
        title: "TV Setup |",
        key: "8.4",
        url: "#",
        children: [
          {
            title: "Approval Matrix |",
            key: "8.4.1",
            url: "/autovyn/admin/TvApproval",
          },
        ],
      },
      {
        title: "User excel |",
        key: "8.5",
        url: "#",
        children: [
          {
            title: "user Rights Report |",
            key: "8.5.1",
            url: "/autovyn/admin/user",
          },
          {
            title: "user Rights Update (Excel) |",
            key: "8.5.2",
            url: "/autovyn/admin/User_Rights_Excel_Update",
          },
        ],
      },
    ],
  },
];

// export const treeData1 = [
//   {
//     title: "Presale",
//     url: "#",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         {/* <GrUserAdmin size={30} className="" title="Presale" /> */}
//         <FaClipboardCheck size={30} className="" title="Presale" />
//         {/* <FaCar size={30} className="" title="Presale" /> */}
//       </div>
//     ),
//     key: "9",
//     children: [
//       {
//         title: "Discount |",
//         key: "1.1",
//         url: "/autovyn/account",
//         children: [
//           {
//             title: "Booking |",
//             key: "1.1.1",
//             url: "/autovyn/account/discount/booking",
//           },
//           {
//             title: "Approver Grid |",
//             key: "1.1.3",
//             url: "/autovyn/account/discount/approvergrid",
//           },
//           {
//             title: "Recent Approvals |",
//             key: "1.1.10",
//             url: "/autovyn/account/discount/recentapprover",
//           },
//           {
//             title: "Maruti Offers |",
//             key: "1.1.11",
//             url: "/autovyn/account/discount/Maruti_Offers",
//           },
//           {
//             title: "Available Models |",
//             key: "1.1.13",
//             url: "/autovyn/account/discount/Available_Model",
//           },
//           {
//             title: "Discount Dashboard |",
//             key: "1.1.4",
//             url: "/autovyn/account/discount/dashboard",
//           },
//           {
//             title: "Reapproval |",
//             key: "1.1.6",
//             url: "/autovyn/account/discount/reapproval",
//           },
//           {
//             title: "For Accounts |",
//             key: "1.1.5",
//             url: "/autovyn/account/discount/discountaccounts",
//           },
//           {
//             title: "Discount Report User Wise |",
//             key: "1.1.7",
//             url: "/autovyn/account/discount/discountreportuser",
//           },
//           {
//             title: "Discount Report Branch Wise |",
//             key: "1.1.8",
//             url: "/autovyn/account/discount/discountreportbranch",
//           },
//           {
//             title: "Discount Report |",
//             key: "1.1.9",
//             url: "/autovyn/account/discount/discountreport",
//           },
//           {
//             title: "Discount Report (All) |",
//             key: "1.1.12",
//             url: "/autovyn/account/discount/discountreports",
//           },
//         ],
//       },
//       {
//         title: "Manual Discount |",
//         key: "1.12",
//         url: "/autovyn/account",
//         children: [
//           {
//             title: "Discount Entry |",
//             key: "1.12.1",
//             url: "/autovyn/account/manualdiscount/booking",
//           },
//           {
//             title: "Discount Grid |",
//             key: "1.12.2",
//             url: "/autovyn/account/manualdiscount/discountgrid",
//           },
//           {
//             title: "Approver Grid |",
//             key: "1.12.3",
//             url: "/autovyn/account/manualdiscount/approvergrid",
//           },
//           {
//             title: "Discount Report |",
//             key: "1.12.5",
//             url: "/autovyn/account/manualdiscount/discountreport",
//           },
//           // {
//           //   title: "Discount Report User Wise |",
//           //   key: "1.12.7",
//           //   url: "/autovyn/account/manualdiscount/discountreportuser",
//           // },
//           {
//             title: "Discount Report Branch Wise |",
//             key: "1.12.8",
//             url: "/autovyn/account/manualdiscount/discountreportbranch",
//           },
//         ],
//       },
//       {
//         title: "Booking Refund |",
//         key: "1.11",
//         url: "#",
//         children: [
//           {
//             title: "Booking |",
//             key: "1.11.1",
//             url: "/autovyn/account/bookingpage",
//           },
//           {
//             title: "Approver Grid |",
//             key: "1.11.2",
//             url: "/autovyn/account/approverGrid",
//           },
//           {
//             title: "Branch Wise Report |",
//             key: "1.11.3",
//             url: "/autovyn/account/branchReport",
//           },
//           {
//             title: "Refund Report |",
//             key: "1.11.4",
//             url: "/autovyn/account/refundreport",
//           },
//         ],
//       },
//       {
//         title: "Booking Allotment |",
//         key: "9.2",
//         url: "#",
//         children: [
//           {
//             title: "Stock Allotment |",
//             key: "9.2.5",
//             url: "/autovyn/preSales/bookingAllotment/StockAllotment",
//           },
//           {
//             title: "Booking Data |",
//             key: "9.2.1",
//             url: "/autovyn/preSales/bookingAllotment/bookingData",
//           },
//           {
//             title: "Chassis Wise Allotment |",
//             key: "9.2.2",
//             url: "/autovyn/preSales/bookingAllotment/allotmentDetails",
//           },
//           {
//             title: "Vehicle Details |",
//             key: "9.2.3",
//             url: "/autovyn/preSales/bookingAllotment/vehicleDetails",
//           },
//           {
//             title: "Approver Grid |",
//             key: "9.2.4",
//             url: "/autovyn/preSales/bookingAllotment/approvergrid",
//           },
//         ],
//       },
//       {
//         title: "Quotation |",
//         key: "9.1",
//         url: "#",
//         children: [
//           {
//             title: "Import Lead Excel |",
//             key: " 9.1.1",
//             url: "/autovyn/preSales/quotation/leadexcel",
//           },
//           {
//             title: "New Lead Mangement |",
//             key: " 9.1.2",
//             url: "/autovyn/preSales/quotation/newlead",
//           },
//           {
//             title: "Lead Management view |",
//             key: " 9.1.3",
//             url: "/autovyn/preSales/quotation/leadview",
//           },
//           {
//             title: "Lead followUp details |",
//             key: " 9.1.4",
//             url: "/autovyn/preSales/quotation/leadfollowUp",
//           },
//           {
//             title: "Quotation |",
//             key: " 9.1.5",
//             url: "/autovyn/preSales/quotation/quotationform",
//           },
//           {
//             title: "Quotation View |",
//             key: " 9.1.6",
//             url: "/autovyn/preSales/quotation/quotationview",
//           },
//           {
//             title: "Quotation Report |",
//             key: " 9.1.7",
//             url: "/autovyn/preSales/quotation/quotationReport",
//           },

//         ],
//       },
//       {
//         title: "New Car Stock Audit |",
//         key: "9.6",
//         url: "#",
//         children: [
//           {
//             title: "Audit |",
//             key: "9.6.1",
//             url: "/autovyn/preSales/newCarAudit",
//           },
//           {
//             title: "Audit Scan |",
//             key: "9.6.2",
//             url: "/autovyn/preSales/newCarAuditScan",
//           },
//         ],
//       },
//       {
//         title: "New Car Stock Management |",
//         key: "9.8",
//         url: "/autovyn/preSales/Stock_Management",
//         children: [
//           {
//             title: "Stock Input |",
//             key: "9.8.1",
//             url: "/autovyn/preSales/Stock_Management/Stock_Input",
//           },
//           {
//             title: "Live Stock |",
//             key: "9.8.2",
//             url: "/autovyn/preSales/Stock_Management/Live_Stock",
//           },
//           {
//             title: "Delivered Vehicles |",
//             key: "9.8.5",
//             url: "/autovyn/preSales/Stock_Management/Delivered_Vehicles",
//           },
//           {
//             title: "Qr Scan |",
//             key: "9.8.3",
//             url: "/autovyn/preSales/Stock_Management/Qr_Scan",
//           },
//           {
//             title: "Internal Branch Master |",
//             key: "9.8.4",
//             url: "/autovyn/preSales/Stock_Management/Internal_Branch_Master",
//           },
//           // {
//           //   title: "Stock Allotment |",
//           //   key: "9.8.5",
//           //   url: "/autovyn/preSales/Stock_Management/Stock_Allotment",
//           // },
//         ],
//       },
//       {
//         title: "Deal Sheet |",
//         key: "9.10",
//         url: "/autovyn/preSales/Deal_Sheet",
//         children: [
//           {
//             title: "Deal Sheet |",
//             key: "9.10.1",
//             url: "/autovyn/preSales/Deal_Sheet",
//           },
//           {
//             title: "My Deals |",
//             key: "9.10.2",
//             url: "/autovyn/preSales/Deal_Sheet/MyDeals",
//           },
//           {
//             title: "Price List Import |",
//             key: "9.10.3",
//             url: "/autovyn/preSales/Deal_Sheet/Price_List_Import",
//           },
//           {
//             title: "Maruti Offers Import |",
//             key: "9.10.8",
//             url: "/autovyn/preSales/Deal_Sheet/Maruti_Offers_Import",
//           },
//           {
//             title: "Discount Paramters |",
//             key: "9.10.4",
//             url: "/autovyn/preSales/Deal_Sheet/discount_parameters",
//           },
//           {
//             title: "Maruti Offers |",
//             key: "9.10.5",
//             url: "/autovyn/account/discount/Maruti_Offers",
//           },
//           {
//             title: "Approver Grid |",
//             key: "9.10.6",
//             url: "/autovyn/preSales/Deal_Sheet/Approver_Grid",
//           },
//           {
//             title: "Insurance Partner |",
//             key: "9.10.7",
//             url: "/autovyn/preSales/Deal_Sheet/Insurance_Partner",
//           },
//         ],
//       },
//       {
//         title: "Inventory Management |",
//         key: "1.13",
//         url: "#",
//         children: [
//           {
//             title: "Vendor Masters |",
//             key: "1.13.1",
//             url: "/autovyn/account/inventory",
//           },
//           {
//             title: "View Item Master |",
//             key: "1.13.2",
//             url: "/autovyn/account/inventory/ItemViewMaster",
//           },
//           {
//             title: "Item Master |",
//             key: "1.13.3",
//             url: "/autovyn/account/inventory/itemMaster",
//           },
//           {
//             title: "Items Excel Import |",
//             key: "1.13.4",
//             url: "/autovyn/account/inventory/itemMasterExcel",
//           },
//           {
//             title: "Purchase Entry |",
//             key: "1.13.5",
//             url: "/autovyn/account/inventory/purchase",
//           },
//           {
//             title: "Sale Entry |",
//             key: "1.13.6",
//             url: "/autovyn/account/inventory/sale",
//           },
//           {
//             title: "Purchase View |",
//             key: "1.13.7",
//             url: "/autovyn/account/inventory/view",
//           },
//           {
//             title: "Sale View |",
//             key: "1.13.9",
//             url: "/autovyn/account/inventory/viewSale",
//           },
//           {
//             title: "Item Wise Transaction |",
//             key: "1.13.8",
//             url: "/autovyn/account/inventory/ItemWiseTransaction",
//           },
//           {
//             title: "Cancel Entry |",
//             key: "1.13.10",
//             url: "/autovyn/account/inventory/entryCancel",
//           },
//           {
//             title: "Stock Transfer - Out |",
//             key: "1.13.11",
//             url: "/autovyn/account/inventory/Trfout",
//           },
//           {
//             title: "Stock Transfer - In |",
//             key: "1.13.12",
//             url: "/autovyn/account/inventory/TrfIn",
//           },
//         ],
//       },
//       {
//         title: "Fuel Management |",
//         key: "1.7",
//         url: "#",
//         children: [
//           {
//             title: "New Car Fuel Slip |",
//             key: "1.7.1",
//             url: "/autovyn/account/newcarfuelslip",
//           },
//           {
//             title: "Branch Master |",
//             key: "1.7.2",
//             url: "/autovyn/account/branchmaster",
//           },
//           {
//             title: "Demo Car Master |",
//             key: "1.7.3",
//             url: "/autovyn/account/democarmaster",
//           },
//           {
//             title: "Demo Car Fuel Slip |",
//             key: "1.7.4",
//             url: "/autovyn/account/democarfuelslip",
//           },
//           {
//             title: "Demo Car Slip Print |",
//             key: "1.7.5",
//             url: "/autovyn/account/democarslipprint",
//           },
//           {
//             title: "Inter Branch Slip |",
//             key: "1.7.6",
//             url: "/autovyn/account/interbranchslip",
//           },
//           {
//             title: "Inter Branch Print |",
//             key: "1.7.7",
//             url: "/autovyn/account/interbranchprint",
//           },
//           {
//             title: "Fuel Slip Register |",
//             key: "1.7.8",
//             url: "/autovyn/account/report",
//           },
//           {
//             title: "Fuel Slip Re-Print |",
//             key: "1.7.9",
//             url: "/autovyn/account/fuelSlipRePrint",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Sales",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
//         <MdAccountCircle size={30} className="" title="Account" />
//       </div>
//     ),
//     url: "#",
//     key: "1",
//     children: [
//       {
//         title: "Doc Management |",
//         key: "9.7",
//         url: "#",
//         children: [
//           {
//             title: "Upload |",
//             key: "9.7.1",
//             url: "/autovyn/preSales/DocManagement",
//           },
//           {
//             title: "View |",
//             key: "9.7.2",
//             url: "/autovyn/preSales/DocManagement/DocView",
//           },
//         ],
//       },
//       {
//         title: "Finance Payout |",
//         key: "1.2",
//         url: "#",
//         children: [
//           {
//             title: "Dashboard |",
//             key: "1.2.1",
//             url: "/autovyn/account/payout",
//           },
//           {
//             title: "All Data View |",
//             key: "1.2.12",
//             url: "/autovyn/account/payout/convertfinancer",
//           },
//           // {
//           //   title: "Payout Master |",
//           //   key: "1.2.10",
//           //   url: "/autovyn/account/payout/financemaster",
//           // },
//           // {
//           //   title: "Create Financer |",
//           //   key: "1.2.13",
//           //   url: "/autovyn/account/payout/createfinancer",
//           // },
//           // {
//           //   title: "Finance Details Pending |",
//           //   key: "1.2.2",
//           //   url: "/autovyn/account/payout/payoutfinancedeatils",
//           // },
//           {
//             title: "Payout Pending |",
//             key: "1.2.3",
//             url: "/autovyn/account/payout/payoutpendingdata",
//           },
//           {
//             title: "Document Upload |",
//             key: "1.2.4",
//             url: "/autovyn/account/payout/payoutdocument",
//           },
//           // {
//           //   title: "Excel Import |",
//           //   key: "1.2.9",
//           //   url: "/autovyn/account/payout/ExcelImport",
//           // },
//           {
//             title: "Pending PreInvoice |",
//             key: "1.2.14",
//             url: "/autovyn/account/payout/payoutpreinvoice",
//           },
//           {
//             title: "Pending Invoice |",
//             key: "1.2.5",
//             url: "/autovyn/account/payout/payoutinvoicepending",
//           },
//           {
//             title: "Pending Payout |",
//             key: "1.2.6",
//             url: "/autovyn/account/payout/payoutpaymentpending",
//           },
//           {
//             title: "Payout Received |",
//             key: "1.2.7",
//             url: "/autovyn/account/payout/payoutpaymentreceived",
//           },
//           {
//             title: "Finance Report |",
//             key: "1.2.8",
//             url: "/autovyn/account/payout/payoutreport",
//           },
//           {
//             title: "Master Report |",
//             key: "1.2.15",
//             url: "/autovyn/account/payout/FlDP",
//           },
//           // {
//           //   title: "Variance Report |",
//           //   key: "1.2.11",
//           //   url: "/autovyn/account/payout/variancereport",
//           // },
//           {
//             title: "Payout Report(Channel Wise) |",
//             key: "1.2.16",
//             url: "/autovyn/account/payout/payoutreportsegment",
//           },
//         ],
//       },
//       {
//         title: "New Vehicle Delivery Tracker |",
//         key: "9.4",
//         url: "#",
//         children: [
//           {
//             title: "Entry |",
//             key: "9.4.1",
//             url: "/autovyn/preSales/icmTracker",
//           },
//           {
//             title: "View |",
//             key: "9.4.2",
//             url: "/autovyn/preSales/icmTracker/vehicleView",
//           },
//           {
//             title: "Delivery View |",
//             key: "9.4.3",
//             url: "/autovyn/preSales/icmTracker/DeliveryView",
//           },
//         ],
//       },
//       {
//         title: "Payment's |",
//         key: "1.8",
//         url: "#",
//         children: [
//           {
//             title: "Vendor Payment |",
//             key: "1.8.1",
//             url: "/autovyn/account/Api_Banking",
//           },
//           {
//             title: "Bank Statement |",
//             key: "1.8.2",
//             url: "/autovyn/account/BankStatement",
//           },
//         ],
//       },
//       {
//         title: "Ledger Master |",
//         key: "1.9",
//         url: "#",
//         children: [
//           {
//             title: "Ledger View |",
//             key: "1.9.1",
//             url: "/autovyn/account/LedgMaster/LedgView",
//           },
//           {
//             title: "New Ledger |",
//             key: "1.9.2",
//             url: "/autovyn/account/LedgMaster/LedgNew",
//           },
//         ],
//       },
//       {
//         title: "Voucher |",
//         key: "1.10",
//         url: "#",
//         children: [
//           {
//             title: "Voucher Master |",
//             key: "1.10.1",
//             url: "/autovyn/account/VoucherMaster",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Insurance",
//     url: "#",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         <FaShieldAlt size={30} className="" title="Insurance" />
//       </div>
//     ),
//     key: "3",
//     children: [
//       {
//         title: "Entry Section |",
//         key: "3.1",
//         url: "#",
//         children: [
//           {
//             title: "LEAD Import |",
//             key: "3.1.1",
//             url: "/autovyn/insurance/insurance",
//           },
//           {
//             title: "Manual Entry |",
//             key: "3.1.2",
//             url: "/autovyn/insurance/insurance/LeadEntry",
//           },
//           {
//             title: "Auto Lead Entry Update |",
//             key: "3.1.3",
//             url: "/autovyn/insurance/insurance/updateleads",
//           },
//           {
//             title: "All Imported Data |",
//             key: "3.1.4",
//             url: "/autovyn/insurance/insurance/allimported",
//           },
//         ],
//       },
//       {
//         title: "CRE Management |",
//         key: "3.2",
//         url: "#",
//         children: [
//           {
//             title: "SET CRE Target |",
//             key: "3.2.1",
//             url: "/autovyn/insurance/insurance/creview",
//           },
//           {
//             title: "Reassign Leads To Cre |",
//             key: "3.2.2",
//             url: "/autovyn/insurance/insurance/creassign",
//           },
//           {
//             title: "Excel Import Reassign Leads To Cre |",
//             key: "3.2.6",
//             url: "/autovyn/insurance/insurance/creassignExcel",
//           },
//           {
//             title: "Cre Target Form |",
//             key: "3.2.3",
//             url: "/autovyn/insurance/insurance/crecreation",
//           },
//           {
//             title: "Executive import |",
//             key: "3.2.4",
//             url: "/autovyn/insurance/insurance/dseimport",
//           },
//           {
//             title: "Manual Executive Section |",
//             key: "3.2.5",
//             url: "/autovyn/insurance/insurance/dsemanual",
//           },
//         ],
//       },
//       {
//         title: "CRE Work |",
//         key: "3.4",
//         url: "#",
//         children: [
//           {
//             title: "Lead Entry |",
//             key: "3.4.1",
//             url: "/autovyn/insurance/insurance/insuranceview",
//           },
//           {
//             title: "Payment Details Entry |",
//             key: "3.4.2",
//             url: "/autovyn/insurance/insurance/paymentdetails",
//           },
//           {
//             title: "Delivery Details Entry |",
//             key: "3.4.3",
//             url: "/autovyn/insurance/insurance/deliverydetails",
//           },
//           {
//             title: "Closed Entry |",
//             key: "3.4.4",
//             url: "/autovyn/insurance/insurance/Updation",
//           },
//           {
//             title: "Policy Document View |",
//             key: "3.4.5",
//             url: "/autovyn/insurance/insurance/UploadData",
//           },
//           {
//             title: "Web Policies Import Section |",
//             key: "3.4.6",
//             url: "/autovyn/insurance/insurance/PaymentImport",
//           },
//           {
//             title: "Web Policies |",
//             key: "3.4.7",
//             url: "/autovyn/insurance/insurance/webpolicy",
//           },
//         ],
//       },
//       {
//         title: "Manager View |",
//         key: "3.7",
//         url: "#",
//         children: [
//           {
//             title: "View All Entry |",
//             key: "3.7.1",
//             url: "/autovyn/insurance/insurance/managerview",
//           },
//           {
//             title: "Policy Import Section |",
//             key: "3.7.2",
//             url: "/autovyn/insurance/insurance/PolicyImport",
//           },
//           {
//             title: "Lead cancellation |",
//             key: "3.7.3",
//             url: "/autovyn/insurance/insurance/cancleleads",
//           },
//         ],
//       },
//       {
//         title: "Dashboards |",
//         key: "3.3",
//         url: "#",
//         children: [
//           {
//             title: "CRE Dashboard |",
//             key: "3.3.1",
//             url: "/autovyn/insurance/insurance/credashboard",
//           },
//           {
//             title: "Manager Dashboard |",
//             key: "3.3.2",
//             url: "/autovyn/insurance/insurance/dashboard",
//           },
//         ],
//       },
//       {
//         title: "Reports |",
//         key: "3.6",
//         url: "#",
//         children: [
//           {
//             title: "Reports |",
//             key: "3.6.1",
//             url: "/autovyn/insurance/insurance/reports",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Payroll",
//     url: "#",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         <FaUsers size={30} className="" title="Payroll" />
//       </div>
//     ),
//     key: "2",
//     children: [
//       {
//         title: "Interview Process |",
//         key: "2.5",
//         url: "/autovyn/payroll/employeedashboard",
//         children: [
//           {
//             title: "Hr Form |",
//             key: " 2.5.1",
//             url: "/autovyn/payroll/interview/hrform",
//           },
//           {
//             title: "",
//             key: " 2.5.2",
//             url: "/autovyn/payroll/interview/zoom",
//           },
//           {
//             title: "Candidate Registration |",
//             key: " 2.5.3",
//             url: "/autovyn/payroll/interview",
//           },
//           {
//             title: "Resume Bank |",
//             key: " 2.5.4",
//             url: "/autovyn/payroll/interview/ResumeBank",
//           },
//           {
//             title: "Shortlisted Applications |",
//             key: " 2.5.5",
//             url: "/autovyn/payroll/interview/shortlistapplication",
//           },
//           {
//             title: "Interview Scheduling |",
//             key: " 2.5.7",
//             url: "/autovyn/payroll/interview/interviewscheduling",
//           },
//           {
//             title: "QRCode |",
//             key: " 2.5.6",
//             url: "/autovyn/payroll/interview/QRcode",
//           },
//         ],
//       },
//       {
//         title: "Hrms |",
//         key: "2.1",
//         url: "/autovyn/payroll/",
//         children: [
//           {
//             title: "ARS |",
//             key: "2.1.1",
//             url: "/autovyn/payroll/ars",
//           },
//           {
//             title: "Employeemaster |",
//             key: "2.1.2",
//             url: "/autovyn/payroll/empmaster",
//           },
//           {
//             title: "Employee View |",
//             key: "2.1.12",
//             url: "/autovyn/payroll/employeeView",
//           },
//           {
//             title: "Mini Employeemaster |",
//             key: "2.1.3",
//             url: "/autovyn/payroll/miniempmaster",
//           },
//           {
//             title: "Letter Creator |",
//             key: "2.1.8",
//             url: "/autovyn/payroll/lettercreator",
//           },
//           {
//             title: "Letter |",
//             key: "2.1.4",
//             url: "/autovyn/payroll/letter",
//           },
//           {
//             title: "Excel Import |",
//             key: "2.1.5",
//             url: "/autovyn/payroll/ExcelImport",
//           },
//           {
//             title: "Excel Import Mini |",
//             key: "2.1.6",
//             url: "/autovyn/payroll/ExcelImportmini",
//           },
//           {
//             title: "Salary Import |",
//             key: "2.1.7",
//             url: "/autovyn/payroll/SalaryImport",
//           },
//           {
//             title: "Reports |",
//             key: "2.1.9",
//             url: "/autovyn/payroll/payrollReports",
//           },
//           {
//             title: "Employee Deduction |",
//             key: "2.1.10",
//             url: "/autovyn/payroll/Empded",
//           },
//           {
//             title: "Employee Ded. View |",
//             key: "2.1.11",
//             url: "/autovyn/payroll/Empdedtable",
//           },
//         ],
//       },
//       {
//         title: "Attendance |",
//         key: "2.6",
//         url: "/autovyn/payroll/attendance |",
//         children: [
//           {
//             title: "Attendance Calender |",
//             key: " 2.6.1",
//             url: "/autovyn/payroll/attendance",
//           },
//           {
//             title: "Mispunch Request |",
//             key: " 2.6.2",
//             url: "/autovyn/payroll/mispunch",
//           },
//           {
//             title: "Mispunch Approve Grid |",
//             key: " 2.6.3",
//             url: "/autovyn/payroll/mispunchapprove",
//           },
//           {
//             title: "Reports |",
//             key: " 2.6.4",
//             url: "/autovyn/payroll/attdencereport",
//           },
//           {
//             title: "Punching |",
//             key: " 2.6.5",
//             url: "/autovyn/payroll/addattendance",
//           },
//           {
//             title: "Punching Approval |",
//             key: " 2.6.6",
//             url: "/autovyn/payroll/addattendance/Approval",
//           },
//           {
//             title: "Leave Request |",
//             key: " 2.6.7",
//             url: "/autovyn/payroll/leaveRequest",
//           },
//           {
//             title: "Leave Approve Grid |",
//             key: " 2.6.8",
//             url: "/autovyn/payroll/leaveApprove",
//           },
//           {
//             title: "Attendance Register |",
//             key: " 2.6.9",
//             url: "/autovyn/payroll/selfAttendance",
//           },
//         ],
//       },
//       {
//         title: "Employee Hiraricy |",
//         key: "2.8",
//         url: "/autovyn/payroll/hire",
//         children: [
//           {
//             title: "Employee Hiraricy |",
//             key: " 2.8.1",
//             url: "/autovyn/payroll/hire",
//           },
//         ],
//       },
//       {
//         title: "HR Masters |",
//         key: "2.4",
//         url: "/autovyn/payroll",
//         children: [
//           {
//             title: "Master |",
//             key: " 2.4.1",
//             url: "/autovyn/payroll/hrmaster",
//           },
//           {
//             title: "Employee Deduction |",
//             key: " 2.4.2",
//             url: "/autovyn/payroll/Empded",
//           },
//           {
//             title: "View Duductions |",
//             key: "2.4.3 ",
//             url: "/autovyn/payroll/Empdedtable",
//           },
//           {
//             title: "Group Master |",
//             key: "2.4.4 ",
//             url: "/autovyn/payroll/Groupmaster",
//           },
//           {
//             title: "Mispunch Reason |",
//             key: "2.4.5",
//             url: "/autovyn/payroll/hrmaster/MispunchReason",
//           },
//         ],
//       },
//       {
//         title: "Loan/Advance |",
//         key: "2.2",
//         url: "/autovyn/payroll/loan",
//         children: [
//           {
//             title: "Advance Request |",
//             key: " 2.2.1",
//             url: "/autovyn/payroll/loan",
//           },
//           {
//             title: "Approver 1 |",
//             key: "2.2.2 ",
//             url: "/autovyn/payroll/loan/aprover1",
//           },
//           {
//             title: "Approver 2 |",
//             key: "2.2.3 ",
//             url: "/autovyn/payroll/loan/aprover2",
//           },
//           {
//             title: "Approver 3 |",
//             key: "2.2.4 ",
//             url: "/autovyn/payroll/loan/aprover3",
//           },
//           {
//             title: "Accounts View |",
//             key: "2.2.5 ",
//             url: "/autovyn/payroll/loan/accounts",
//           },
//           {
//             title: "Employee Details |",
//             key: "2.2.6 ",
//             url: "/autovyn/payroll/loan/empdetails",
//           },
//         ],
//       },
//       {
//         title: "Exit Process |",
//         key: "2.13",
//         url: "#",
//         children: [
//           {
//             title: "Employee Self Exit |",
//             key: " 2.13.1",
//             url: "/autovyn/payroll/EmployeeExitProcess/EmployeeSelfExit",
//           },

//           {
//             title: "Hod View |",
//             key: " 2.13.2",
//             url: "/autovyn/payroll/EmployeeExitProcess/HodView",
//           },
//           {
//             title: "",
//             key: " 2.13.3",
//             url: "/autovyn/payroll/EmployeeExitProcess/HodForm",
//           },
//           {
//             title: "",
//             key: " 2.13.4",
//             url: "/autovyn/payroll/EmployeeExitProcess/NewEmployeeExit(HOD)",
//           },
//           {
//             title: "HR View |",
//             key: " 2.13.5",
//             url: "/autovyn/payroll/EmployeeExitProcess/HrView",
//           },
//           {
//             title: "",
//             key: " 2.13.6",
//             url: "/autovyn/payroll/EmployeeExitProcess/NewEmployeeExit(HR)",
//           },
//           {
//             title: "Ceo View |",
//             key: " 2.13.7",
//             url: "/autovyn/payroll/EmployeeExitProcess/CeoView",
//           },
//         ],
//       },
//       {
//         title: "WishWell |",
//         key: "2.14",
//         url: "#",
//         children: [
//           {
//             title: "WishWell |",
//             key: " 2.14.1",
//             url: "/autovyn/payroll/wishwell",
//           },
//         ],
//       },
//       {
//         title: "Employee Month Report |",
//         key: "4.6",
//         url: "",
//         children: [
//           {
//             title: "Employee Month Report |",
//             key: "4.6.1",
//             url: "/autovyn/service/EmpMonthReport",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Expense",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
//         <MdAccountCircle size={30} className="" title="Account" />
//       </div>
//     ),
//     url: "#",
//     key: "13",
//     children: [
//       {
//         title: "Expense Management |",
//         key: "2.11",
//         url: "",
//         children: [
//           {
//             title: "View Expense |",
//             key: "2.11.1",
//             url: "/autovyn/expense/viewExpense",
//           },
//           {
//             title: "Add Expense |",
//             key: "2.11.2",
//             url: "/autovyn/expense/addExpense",
//           },
//           {
//             title: "Approve Expense |",
//             key: "2.11.3",
//             url: "/autovyn/expense/approveExpense",
//           },
//           {
//             title: "Add Template |",
//             key: "2.11.4",
//             url: "/autovyn/expense/addTemplate",
//           },
//           {
//             title: "Location Wise Report |",
//             key: "2.11.6",
//             url: "/autovyn/expense/ExpenseReport",
//           },
//           {
//             title: "DashBoard |",
//             key: "2.11.5",
//             url: "/autovyn/expense/expensedashboard",
//           },
//         ],
//       },
//       {
//         title: "Travelexp |", //Employee Hiraricy
//         key: "2.9",
//         url: "/autovyn/payroll/Travelexp",
//         children: [
//           {
//             title: "Addtravelexp |",
//             key: " 2.9.1",
//             url: "/autovyn/payroll/addtravelexp",
//           },
//           {
//             title: "MySelf |",
//             key: " 2.9.2",
//             url: "/autovyn/payroll/MySelf",
//           },
//           {
//             title: "Team |",
//             key: " 2.9.3",
//             url: "/autovyn/payroll/Team",
//           },
//         ],
//       },
//       {
//         title: "Payment Tracker |",
//         key: "9.9",
//         url: "/autovyn/preSales/Payment_Tracker",
//         children: [
//           {
//             title: "Add Payment |",
//             key: "9.9.1",
//             url: "/autovyn/preSales/Payment_Tracker",
//           },
//           {
//             title: "Approver Grid |",
//             key: "9.9.2",
//             url: "/autovyn/preSales/Payment_Tracker/Approver_Grid",
//           },
//           {
//             title: "Dashboard |",
//             key: "9.9.3",
//             url: "/autovyn/preSales/Payment_Tracker/dashboard",
//           },
//         ],
//       },
//       {
//         title: "Petty Cash |",
//         key: "1.4",
//         url: "#",
//         children: [
//           {
//             title: "Petty Cash Raiser |",
//             key: "1.4.1",
//             url: "/autovyn/account/pettycash",
//           },
//           {
//             title: "Petty Cash Approve |",
//             key: "1.4.2",
//             url: "/autovyn/account/pettycashapprover",
//           },
//           {
//             title: "Petty Cash Cashier |",
//             key: "1.4.3",
//             url: "/autovyn/account/pettycashcashier",
//           },
//         ],
//       },
//       {
//         title: "Budget |",
//         key: "1.6",
//         url: "#",
//         children: [
//           {
//             title: "Create Budget |",
//             key: "1.6.1",
//             url: "/autovyn/payroll/budgeting",
//           },
//           {
//             title: "Budget DashBoard |",
//             key: "1.6.2",
//             url: "/autovyn/payroll/budgeting/budgetDashboard",
//           },
//           {
//             title: "Branch Expense |",
//             key: "1.6.3",
//             url: "/autovyn/account/Branch_Expense",
//           },
//           {
//             title: "Expense Allocation |",
//             key: "1.6.4",
//             url: "/autovyn/account/Expense_Allocation",
//           },
//         ],
//       },
//       {
//         title: "Daily Cash Updation |",
//         key: "1.14",
//         url: "#",
//         children: [
//           {
//             title: "Daily Cash Balance Updation |",
//             key: "1.14.1",
//             url: "/autovyn/account/Daily_Cash_Bal_Updation",
//           },
//           {
//             title: "Cashier view |",
//             key: "1.14.2",
//             url: "/autovyn/account/Cashier_view",
//           },
//           {
//             title: "CEO Branchwise view |",
//             key: "1.14.3",
//             url: "/autovyn/account/CEO_branch_view",
//           },
//           {
//             title: "CEO Ledgerwise view |",
//             key: "1.14.4",
//             url: "/autovyn/account/CEO_ledger_view",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Service",
//     url: "#",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         <FaTools size={30} className="" title="Service" />
//       </div>
//     ),
//     key: "4",
//     children: [
//       {
//         title: "Service Offer |",
//         key: "4.1",
//         url: "",
//         children: [
//           {
//             title: "Offer Master |",
//             key: "4.1.1",
//             url: "/autovyn/service/serviceOffers/offerMaster",
//           },
//           {
//             title: "Customer Excel Import |",
//             key: "4.1.2",
//             url: "/autovyn/service/serviceOffers/customerImport",
//           },
//           {
//             title: "Apply Offer |",
//             key: "4.1.3",
//             url: "/autovyn/service/serviceOffers/applyOffer",
//           },
//           {
//             title: "Offer Report |",
//             key: "4.1.4",
//             url: "/autovyn/service/serviceOffers/offerReport",
//           },
//           {
//             title: "DashBoard |",
//             key: "4.1.5",
//             url: "/autovyn/service/serviceOffers/dashboard",
//           },
//           {
//             title: "What's App History |",
//             key: "4.1.6",
//             url: "/autovyn/service/serviceOffers/WhatsAppHst",
//           },
//         ],
//       },
//       {
//         title: "Bodyshop Claim |",
//         key: "4.2",
//         url: "",
//         children: [
//           {
//             title: "Vehicle Entry |",
//             key: "4.2.1",
//             url: "/autovyn/service/bodyShopClaim",
//           },
//           {
//             title: "View |",
//             key: "4.2.2",
//             url: "/autovyn/service/bodyShopClaim/vehicleView",
//           },
//           {
//             title: "Manager View |",
//             key: "4.2.3",
//             url: "/autovyn/service/bodyShopClaim/managerBodyShopClaim",
//           },
//           {
//             title: "DMS Sheet Import |",
//             key: "4.2.4",
//             url: "/autovyn/service/bodyShopClaim/jobCardImport",
//           },
//           {
//             title: "Jobcards Tracking |",
//             key: "4.2.5",
//             url: "/autovyn/service/bodyShopClaim/bodyShopDashboard",
//           },
//           {
//             title: "Claim Report |",
//             key: "4.2.6",
//             url: "/autovyn/service/bodyShopClaim/claimReport",
//           },
//         ],
//       },
//       {
//         title: "Part Suggestive Order |",
//         key: "4.4",
//         url: "",
//         children: [
//           {
//             title: "Minimum Stock Import |",
//             key: "4.4.1",
//             url: "/autovyn/service/MinStockImport",
//           },
//           {
//             title: "Part Stock Register Import |",
//             key: "4.4.2",
//             url: "/autovyn/service/PartStockImport",
//           },
//           {
//             title: "Part Suggestive Order |",
//             key: "4.4.3",
//             url: "/autovyn/service/PartSuggestiveOrder",
//           },
//           {
//             title: "Report |",
//             key: "4.4.4",
//             url: "/autovyn/service/PartReport",
//           },
//         ],
//       },
//       {
//         title: "Reports |",
//         key: "4.3",
//         url: "",
//         children: [
//           {
//             title: "Holdup Report |",
//             key: "4.3.1",
//             url: "/autovyn/service/BodyShopReports",
//           },
//           {
//             title: "Customer Part Order |",
//             key: "4.3.2",
//             url: "/autovyn/service/Customer_Part_Order",
//           },
//           {
//             title: "Customer Part View |",
//             key: "4.3.3",
//             url: "/autovyn/service/Customer_Part_View",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "True Value",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         <FaBalanceScale size={30} className="" title="True Value" />
//       </div>
//     ),
//     url: "#",
//     key: "5",
//     children: [
//       {
//         title: "TrueValue Dms |",
//         key: "5.1",
//         url: "#",
//         children: [
//           {
//             title: "Dms Main |",
//             key: "5.1.1",
//             url: "/autovyn/truevalue/dmsmain",
//           },
//           {
//             title: "Pending Purchase |",
//             key: "5.1.2",
//             url: "/autovyn/truevalue/pendingPurchase",
//           },
//           {
//             title: "Pending Sale |",
//             key: "5.1.3",
//             url: "/autovyn/truevalue/pendingSale",
//           },
//           {
//             title: "Non Delivered |",
//             key: "5.1.4",
//             url: "/autovyn/truevalue/nonDelivered",
//           },
//           {
//             title: "Delivered |",
//             key: "5.1.5",
//             url: "/autovyn/truevalue/delivered",
//           },
//           {
//             title: "Approver Grid |",
//             key: "5.1.6",
//             url: "/autovyn/truevalue/approverDms",
//           },
//         ],
//       },
//       {
//         title: "TrueValue Manual |",
//         key: "5.2",
//         url: "#",
//         children: [
//           {
//             title: "Purchase Enquiry |",
//             key: "5.2.14",
//             url: "/autovyn/truevalue/tvPurchaseEnquiry",
//           },
//           {
//             title: "Purchase Enquiry View |",
//             key: "5.2.15",
//             url: "/autovyn/truevalue/tvPurchaseEnquiryView",
//           },
//           {
//             title: "Purchase Enquiry Approval |",
//             key: "5.2.16",
//             url: "/autovyn/truevalue/approverPurchase",
//           },
//           {
//             title: "Purchase Unpost |",
//             key: "5.2.12",
//             url: "/autovyn/truevalue/unPostedPurchase",
//           },
//           {
//             title: "Manual Main |",
//             key: "5.2.1",
//             url: "/autovyn/truevalue/manualmain",
//           },
//           {
//             title: "Stock TV Car |",
//             key: "5.2.2",
//             url: "/autovyn/truevalue/pending",
//           },
//           {
//             title: "Non Delivered |",
//             key: "5.2.3",
//             url: "/autovyn/truevalue/nonDeliveredm",
//           },
//           {
//             title: "Delivered |",
//             key: "5.2.4",
//             url: "/autovyn/truevalue/deliveredm",
//           },
//           {
//             title: "Approver Grid |",
//             key: "5.2.5",
//             url: "/autovyn/truevalue/approver",
//           },
//           {
//             title: "Dashboard |",
//             key: "5.2.6",
//             url: "/autovyn/truevalue/dashboard",
//           },
//           {
//             title: "Purchase Register |",
//             key: "5.2.7",
//             url: "/autovyn/truevalue/purReport",
//           },
//           {
//             title: "Sale Register |",
//             key: "5.2.8",
//             url: "/autovyn/truevalue/saleReport",
//           },
//           {
//             title: "ICM Register |",
//             key: "5.2.9",
//             url: "/autovyn/truevalue/icmRegister",
//           },
//           {
//             title: "Stock Report |",
//             key: "5.2.10",
//             url: "/autovyn/truevalue/stockReport",
//           },
//           {
//             title: "ICM Register |",
//             key: "5.2.11",
//             url: "/autovyn/truevalue/icmRegisterSalesD",
//           },
//           {
//             title: "Sale Summary |",
//             key: "5.2.13",
//             url: "/autovyn/truevalue/saleSummary",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Incentive",
//     url: "#",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         <FaBoxOpen size={30} className="" title="Incentive" />
//       </div>
//     ),
//     key: "6",
//     children: [
//       {
//         title: "Incentive |",
//         key: "6.1",
//         url: "#",
//         children: [
//           { title: "Master |", key: "6.1.1", url: "/autovyn/payroll/hrmaster" },
//           {
//             title: "Dse Master |",
//             key: "6.1.8",
//             url: "/autovyn/incentive/DseMaster",
//           },
//           {
//             title: "TL Master |",
//             key: "6.1.9",
//             url: "/autovyn/incentive/TlMaster",
//           },
//           {
//             title: "Master View |",
//             key: "6.1.2",
//             url: "/autovyn/payroll/hire",
//           },
//           {
//             title: "DSE Master Import |",
//             key: "6.1.3",
//             url: "/autovyn/incentive/dseExcelImport",
//           },
//           {
//             title: "TL Master Import |",
//             key: "6.1.4",
//             url: "/autovyn/incentive/tlExcelImport",
//           },
//           {
//             title: "Incentive Policy |",
//             key: "6.1.10",
//             url: "/autovyn/incentive/incentivePolicy",
//           },
//           {
//             title: "Reports |",
//             key: "6.1.5",
//             url: "/autovyn/incentive/increport",
//           },
//           {
//             title: "Exchange TV Import |",
//             key: "6.1.6",
//             url: "/autovyn/incentive/trueValueImport",
//           },
//           {
//             title: "New Car Payout |",
//             key: "6.1.7",
//             url: "/autovyn/incentive/NewCarPayout",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Asset",
//     url: "/autovyn/asset/processflow",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         <AiOutlineAudit size={30} className="" title="Asset" />
//       </div>
//     ),
//     key: "7",
//     children: [
//       {
//         title: "Masters |",
//         key: "7.1",
//         url: "#",
//         children: [
//           {
//             title: "Process Flow |",
//             key: "7.1.6",
//             url: "/autovyn/asset/processflow",
//           },
//           {
//             title: "Fixed Asset Masters |",
//             key: "7.1.1",
//             url: "/autovyn/asset",
//           },
//           {
//             title: "Consumable Asset Masters |",
//             key: "7.1.2",
//             url: "/autovyn/asset/Consumableasset",
//           },
//           {
//             title: "Vendor Masters |",
//             key: "7.1.7",
//             url: "/autovyn/asset/vendorMaster",
//           },
//           {
//             title: "Set Prefix Name |",
//             key: "7.1.4",
//             url: "/autovyn/asset/PrefixName",
//           },
//           {
//             title: "Asset Creation |",
//             key: "7.1.3",
//             url: "/autovyn/asset/assetview",
//           },
//           {
//             title: "Master ExcelImport |",
//             key: "7.1.8",
//             url: "/autovyn/asset/MasterExcelImport",
//           },
//         ],
//       },
//       {
//         title: "View Section |",
//         key: "7.2",
//         url: "#",
//         children: [
//           {
//             title: "All Asset View |",
//             key: "7.2.1",
//             url: "/autovyn/asset/allassetview",
//           },

//           {
//             title: "Stock View |",
//             key: "7.2.3",
//             url: "/autovyn/asset/stockview",
//           },
//           {
//             title: "SubCategory View |",
//             key: "7.2.4",
//             url: "/autovyn/asset/Categorywiseview",
//           },
//         ],
//       },

//       {
//         title: "Employee Asset |",
//         key: "7.3",
//         url: "#",
//         children: [
//           {
//             title: "Employee Asset Request |",
//             key: "7.3.1",
//             url: "/autovyn/asset/assetissue",
//           },
//           {
//             title: "Employee Asset Request Approval |",
//             key: "7.3.2",
//             url: "/autovyn/asset/assetissue/assetissueapproval",
//           },
//           {
//             title: "Employee Asset Allocation |",
//             key: "7.3.3",
//             url: "/autovyn/asset/assetissue/StoreManager",
//           },
//           {
//             title: "Direct Employee Asset Issue |",
//             key: "7.3.4",
//             url: "/autovyn/asset/assetissue/DirectAssetIssue",
//           },
//           {
//             title: "Common Asset Issue |",
//             key: "7.3.5",
//             url: "/autovyn/asset/assetissue/commonAssetIssue",
//           },
//         ],
//       },
//       //       {
//       //         title: "Purchase Order |",
//       //         key: "7.4",
//       //         url: "#",
//       //         children: [
//       //           {
//       //             title: "Purchase Request |",
//       //             key: "7.4.6",
//       //             url: "/autovyn/asset/AssetRequest",
//       //           },
//       //           {
//       //             title: "Purchase Request View |",
//       //             key: "7.4.7",
//       //             url: "/autovyn/asset/AssetRequestView",
//       //           },
//       //           {
//       //             title: "Purchase Request Approval |",
//       //             key: "7.4.8",
//       //             url: "/autovyn/asset/PurchaseRequestApproval",
//       //           },
//       // {
//       //             title: "Purchase Request To Order |",
//       //             key: "7.4.9",
//       //             url: "/autovyn/asset/AssetRequestToOrder",
//       //           },
//       //           {
//       //             title: "Create Purchase Order |",
//       //             key: "7.4.1",
//       //             url: "/autovyn/asset/purchaseorder",
//       //           },
//       //           {
//       //             title: "Edit Purchase Order |",
//       //             key: "7.4.2",
//       //             url: "/autovyn/asset/viewpurchaseorder",
//       //           },
//       //           {
//       //             title: "Purchase Order Approval |",
//       //             key: "7.4.3",
//       //             url: "/autovyn/asset/purchaseapproval",
//       //           },
//       //           {
//       //             title: "All Purchase Order View |",
//       //             key: "7.4.4",
//       //             url: "/autovyn/asset/PurchaseView",
//       //           },
//       //           {
//       //             title: "Back Order View |",
//       //             key: "7.4.5",
//       //             url: "/autovyn/asset/backOrders",
//       //           },
//       //         ],
//       //       },
//       //       {
//       //         title: "Purchase Entry |",
//       //         key: "7.5",
//       //         url: "#",
//       //         children: [
//       //           {
//       //             title: "Assets Purchase Entry |",
//       //             key: "7.5.1",
//       //             url: "/autovyn/asset/PurchaseEntry",
//       //           },
//       //           {
//       //             title: "Purchased Asset Entry |",
//       //             key: "7.5.2",
//       //             url: "/autovyn/asset/purchaseassetentry",
//       //           },
//       //           {
//       //             title: "Purchase View |",
//       //             key: "7.5.3",
//       //             url: "/autovyn/asset/view",
//       //           },

//       //         ],
//       //       },
//       {
//         title: "Asset Branch Transfer |",
//         key: "7.6",
//         url: "#",
//         children: [
//           {
//             title: "Asset Branch Transfer Request |",
//             key: "7.6.1",
//             url: "/autovyn/asset/branchtransfer",
//           },
//           {
//             title: "Branch Transfer Request View |",
//             key: "7.6.2",
//             url: "/autovyn/asset/branchtransfer/BranchRequestView",
//           },
//           {
//             title: "Asset Branch Transfer Request Receive |",
//             key: "7.6.3",
//             url: "/autovyn/asset/orderview",
//           },
//           {
//             title: "Direct Asset Branch Transfer |",
//             key: "7.6.4",
//             url: "/autovyn/asset/branchtransfer/Assettransfer",
//           },
//           {
//             title: "View Direct Asset Branch Transfer |",
//             key: "7.6.5",
//             url: "/autovyn/asset/branchtransfer/ViewAssettransfer",
//           },
//           {
//             title: "Direct Transferred Asset |",
//             key: "7.6.6",
//             url: "/autovyn/asset/branchtransfer/DirectTransferredAsset",
//           },
//         ],
//       },
//       {
//         title: "Asset Pooling and Reallocation |",
//         key: "7.11",
//         url: "#",
//         children: [
//           {
//             title: "Asset Pooling |",
//             key: "7.11.1",
//             url: "/autovyn/asset/assetpooling",
//           },
//           {
//             title: "Asset Pooling View |",
//             key: "7.11.2",
//             url: "/autovyn/asset/assetpollingview",
//           },
//           {
//             title: "Asset Reallocation |",
//             key: "7.11.3",
//             url: "/autovyn/asset/assetreallocation",
//           },
//           {
//             title: "Asset Reallocation Form |",
//             key: "7.11.4",
//             url: "/autovyn/asset/assetreallocationform",
//           },
//         ],
//       },
//       {
//         title: "Asset Service |",
//         key: "7.9",
//         url: "#",
//         children: [
//           {
//             title: "Employee Asset Service Request |",
//             key: "7.9.2",
//             url: "/autovyn/asset/assetservice/EmployeeAssetService",
//           },
//           {
//             title: "Asset Service Approval |",
//             key: "7.9.3",
//             url: "/autovyn/asset/assetservice/ApproverGrid",
//           },
//           {
//             title: "Asset Service |",
//             key: "7.9.1",
//             url: "/autovyn/asset/assetservice",
//           },
//         ],
//       },
//       {
//         title: "Asset Reminders |",
//         key: "7.10",
//         url: "#",
//         children: [
//           {
//             title: "Create Reminder |",
//             key: "7.10.1",
//             url: "/autovyn/asset/assetreminder/addreminder",
//           },
//         ],
//       },
//       {
//         title: "DashBoards |",
//         key: "7.7",
//         url: "#",
//         children: [
//           {
//             title: "Asset Stock Dashboard |",
//             key: "7.7.1",
//             url: "/autovyn/asset/AssetDashboard",
//           },
//           {
//             title: "Asset Issue Dashboard |",
//             key: "7.7.2",
//             url: "/autovyn/asset/AssetIssueDashboard",
//           },
//         ],
//       },
//       {
//         title: "Report |",
//         key: "7.8",
//         url: "#",
//         children: [
//           {
//             title: "Employee Wise Asset Issue |",
//             key: "7.8.1",
//             url: "/autovyn/asset/Reports",
//           },
//           {
//             title: "Asset Wise Issue |",
//             key: "7.8.2",
//             url: "/autovyn/asset/Reports/AssetWiseIssue",
//           },
//           {
//             title: "Location Wise Asset |",
//             key: "7.8.3",
//             url: "/autovyn/asset/Reports/LocationWise",
//           },
//           {
//             title: "Asset Wise |",
//             key: "7.8.4",
//             url: "/autovyn/asset/Reports/AssetDetails",
//           },
//           {
//             title: "Asset Transfer Report|",
//             key: "7.8.5",
//             url: "/autovyn/asset/AssetTransfer",
//           },
//           {
//             title: "AMC Expiry Report |",
//             key: "7.8.6",
//             url: "/autovyn/asset/Reports/AmcReport",
//           },
//           {
//             title: "Limited Assets Report |",
//             key: "7.8.7",
//             url: "/autovyn/asset/Reports/AssetMinQty",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Purchase",
//     url: "/autovyn/asset/PurchaseProcessFlow",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         <IoCart size={38} className="" title="Purchase" />
//       </div>
//     ),
//     key: "12",
//     children: [
//       {
//         title: "Purchase Request |",
//         key: "12.1",
//         url: "#",
//         children: [
//           {
//             title: "Process Flow |",
//             key: "12.1.5",
//             url: "/autovyn/asset/PurchaseProcessFlow",
//           },
//           {
//             title: "Purchase Request |",
//             key: "12.1.1",
//             url: "/autovyn/asset/AssetRequest",
//           },
//           {
//             title: "Purchase Request View |",
//             key: "12.1.2",
//             url: "/autovyn/asset/AssetRequestView",
//           },
//           {
//             title: "Purchase Inventory Approval |",
//             key: "12.1.3",
//             url: "/autovyn/asset/PurchaseInventoryApproval",
//           },
//           {
//             title: "Special Purchase Inventory Approval |",
//             key: "12.1.6",
//             url: "/autovyn/asset/SpecialPurchaseInventoryApproval",
//           },
//           {
//             title: "Purchase Request To Order |",
//             key: "12.1.4",
//             url: "/autovyn/asset/AssetRequestToOrder",
//           },
//         ],
//       },
//       {
//         title: "Purchase Order |",
//         key: "12.2",
//         url: "#",
//         children: [
//           {
//             title: "Create Purchase Order |",
//             key: "12.2.1",
//             url: "/autovyn/asset/purchaseorder",
//           },
//           {
//             title: "Edit Purchase Order |",
//             key: "12.2.2",
//             url: "/autovyn/asset/viewpurchaseorder",
//           },
//           {
//             title: "Purchase Order Approval |",
//             key: "12.2.3",
//             url: "/autovyn/asset/purchaseapproval",
//           },
//           {
//             title: "All Purchase Order View |",
//             key: "12.2.4",
//             url: "/autovyn/asset/PurchaseView",
//           },
//           {
//             title: "Back Order View |",
//             key: "12.2.5",
//             url: "/autovyn/asset/backOrders",
//           },
//         ],
//       },
//       {
//         title: "Purchase Entry |",
//         key: "12.3",
//         url: "#",
//         children: [
//           {
//             title: "Assets Purchase Entry |",
//             key: "12.3.1",
//             url: "/autovyn/asset/PurchaseEntry",
//           },
//           {
//             title: "Purchased Asset Entry |",
//             key: "12.3.2",
//             url: "/autovyn/asset/purchaseassetentry",
//           },
//           {
//             title: "Purchase View |",
//             key: "12.3.3",
//             url: "/autovyn/asset/view",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "MGA",
//     url: "/autovyn/MGA/MGAApproval/Processflow",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         {/* <GrUserAdmin size={34} className="" title="Presale" /> */}
//         <IoIdCard size={38} className="" title="MGA" />
//         {/* <FaCar size={34} className="" title="Presale" /> */}
//       </div>
//     ),
//     key: "10",
//     children: [
//       {
//         title: "MGA Approval (Post Delivery)",
//         key: "10.1.1",
//         url: "#",
//         children: [
//           {
//             title: "Process Flow |",
//             key: "10.1.6",
//             url: "/autovyn/MGA/MGAApproval/Processflow",
//           },
//           {
//             title: "MGA Request Form |",
//             key: "10.1.2",
//             url: "/autovyn/MGA/MGAApproval",
//           },
//           {
//             title: "MGA View |",
//             key: "10.1.3",
//             url: "/autovyn/MGA/MGAApproval/MGAView",
//           },
//           {
//             title: "MGA Approval |",
//             key: "10.1.4",
//             url: "/autovyn/MGA/MGAApproval/ApproverGrid",
//           },
//           {
//             title: "MGA Details |",
//             key: "10.1.5",
//             url: "/autovyn/MGA/MGAApproval/MGADetails",
//           },
//           {
//             title: "MGA Update |",
//             key: "10.1.8",
//             url: "/autovyn/MGA/MGAApproval/MGAUpdate",
//           },
//           {
//             title: "Report |",
//             key: "10.1.7",
//             url: "/autovyn/MGA/MGAApproval/Reports",
//           },
//           {
//             title: "Dashboard |",
//             key: "10.1.9",
//             url: "/autovyn/MGA/MGAApproval/Dashboards",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Dashboard",
//     url: "#",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         {/* <GrUserAdmin size={30} className="" title="Presale" /> */}
//         <MdDashboard size={30} className="" title="Dashboard" />
//         {/* <FaCar size={30} className="" title="Presale" /> */}
//       </div>
//     ),
//     key: "11",
//     children: [
//       {
//         title: "Sales Dashboards |",
//         key: "11.1",
//         url: "#",
//         children: [
//           {
//             title: "Sales Dashboard |",
//             key: "11.1.2",
//             url: "/autovyn/dashboards/sales",
//           },
//           {
//             title: "Model Wise Sales Dashboard |",
//             key: "11.1.4",
//             url: "/autovyn/dashboards/modelwisesales",
//           },
//           {
//             title: "Discount Dashboard |",
//             key: "11.1.3",
//             url: "/autovyn/dashboards/discount",
//           },
//           {
//             title: "Discount Dashboard ( LY vs CY ) |",
//             key: "11.1.1",
//             url: "/autovyn/dashboards/discountdashboard",
//           },
//           {
//             title: "Stock vs Booking |",
//             key: "11.1.5",
//             url: "/autovyn/dashboards/stockandbooking",
//           },
//           {
//             title: "New Car Sale Report |",
//             key: "11.1.6",
//             url: "/autovyn/dashboards/NewCarSaleReport",
//           },
//           {
//             title: "Vahan Excel Import |",
//             key: "11.1.7",
//             url: "/autovyn/dashboards/Vahan_Excel_Import",
//           },
//           {
//             title: "Vahan Pending List |",
//             key: "11.1.8",
//             url: "/autovyn/dashboards/Vahan_Pending_List",
//           },
//           {
//             title: "Stock View |",
//             key: "11.1.9",
//             url: "/autovyn/dashboards/stock_view",
//           },

//         ],
//       },
//       {
//         title: "Workshop Dashboards |",
//         key: "11.2",
//         url: "#",
//         children: [
//           {
//             title: "Dashboard |",
//             key: "11.2.4",
//             url: "/autovyn/dashboards/workdashboard",
//           },
//           {
//             title: "Load Dashboard  |",
//             key: "11.2.1",
//             url: "/autovyn/dashboards/workshopdashboard",
//           },
//           {
//             title: "Labour Dashboard  |",
//             key: "11.2.2",
//             url: "/autovyn/dashboards/workshoplabour",
//           },
//           {
//             title: "Labour Discount Dashboard |",
//             key: "11.2.3",
//             url: "/autovyn/dashboards/workshoplabourdiscount",
//           },
//           {
//             title: "Spares Dashboard |",
//             key: "11.2.5",
//             url: "/autovyn/dashboards/workshopspares",
//           },
//           {
//             title: "Spares Discount Dashboard |",
//             key: "11.2.6",
//             url: "/autovyn/dashboards/workshopsparesdiscount",
//           },
//           {
//             title: "WorkShop Profit |",
//             key: "11.2.7",
//             url: "/autovyn/dashboards/Workshop_Profit",
//           },
//           {
//             title: "WorkShop Bill Wise Profit |",
//             key: "11.2.9",
//             url: "/autovyn/dashboards/Workshop_BillWise_Profit",
//           },
//           {
//             title: "Profit Margin |",
//             key: "11.2.8",
//             url: "/autovyn/dashboards/Profit_Margin",
//           },
//         ],
//       },
//       {
//         title: "Bodyshop Dashboards |",
//         key: "11.3",
//         url: "#",
//         children: [
//           {
//             title: "Dashboard |",
//             key: "11.3.1",
//             url: "/autovyn/dashboards/bodydashboard",
//           },
//           {
//             title: "Load Dashboard  |",
//             key: "11.3.2",
//             url: "/autovyn/dashboards/bodyshopLoad",
//           },
//           {
//             title: "Labour Dashboard  |",
//             key: "11.3.3",
//             url: "/autovyn/dashboards/bodyshoplabour",
//           },
//           {
//             title: "Labour Discount Dashboard  |",
//             key: "11.3.4",
//             url: "/autovyn/dashboards/bodyshoplabourdiscount",
//           },
//           {
//             title: "Spares Dashboard  |",
//             key: "11.3.5",
//             url: "/autovyn/dashboards/bodyshopspares",
//           },
//           {
//             title: "Spares Discount Dashboard  |",
//             key: "11.3.6",
//             url: "/autovyn/dashboards/bodyshopsparesdiscount",
//           },
//           {
//             title: "BodyShop Profit |",
//             key: "11.3.7",
//             url: "/autovyn/dashboards/BodyShop_Profit",
//           },
//         ],
//       },
//       {
//         title: "HRMS Dashboards |",
//         key: "11.4",
//         url: "#",
//         children: [
//           {
//             title: "HRDashboard |",
//             key: "11.4.1",
//             url: "/autovyn/dashboards/hrdashboard",
//           },
//           {
//             title: "Attendance|",
//             key: "11.4.2",
//             url: "/autovyn/dashboards/attendancedashboard",
//           },
//           {
//             title: "Mispunch |",
//             key: "11.4.3",
//             url: "/autovyn/dashboards/MissPunchDashboard",
//           },
//           {
//             title: "GatePass |",
//             key: "11.4.4",
//             url: "/autovyn/dashboards/GatePassDashboard",
//           },
//         ],
//       },
//       {
//         title: "Other Dashboards |",
//         key: "11.5",
//         url: "/autovyn/dashboards/employeedashboard",
//         children: [
//           {
//             title: "Bank Dashboard |",
//             key: "11.5.1",
//             url: "/autovyn/dashboards/bankDashboard",
//           },
//           {
//             title: "Cash Dashboard |",
//             key: "11.5.2",
//             url: "/autovyn/dashboards/cashDashboard",
//           },
//           {
//             title: "VAS Dashboard |",
//             key: "11.5.3",
//             url: "/autovyn/dashboards/vasDashboard",
//           },
//         ],
//       },

//     ],
//   },
//   {
//     title: "GetPass",
//     url: "#",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         {/* <GrUserAdmin size={30} className="" title="Presale" /> */}
//         <MdDashboard size={30} className="" title="Dashboard" />
//         {/* <FaCar size={30} className="" title="Presale" /> */}
//       </div>
//     ),
//     key: "14",
//     children: [
//       {
//         title: "Employee Gatepass |",
//         key: "2.7",
//         url: "/autovyn/payroll/empgatepass",
//         children: [
//           {
//             title: "Gatepass Request |",
//             key: " 2.7.1",
//             url: "/autovyn/payroll/empgatepass",
//           },
//           {
//             title: "Gatepass Approval |",
//             key: " 2.7.2",
//             url: "/autovyn/payroll/gatepassapprove",
//           },
//           {
//             title: "Guard View |",
//             key: " 2.7.3",
//             url: "/autovyn/payroll/guardview",
//           },
//         ],
//       },
//       {
//         title: "Demo Car GatePass |",
//         key: "2.10",
//         url: "/autovyn/payroll/DemoGatePass",
//         children: [
//           {
//             title: "Demo Car Master |",
//             key: " 2.10.5",
//             url: "/autovyn/payroll/DemoGatePass/DemoCarMaster",
//           },
//           {
//             title: "Dashboard Window |",
//             key: " 2.10.1",
//             url: "/autovyn/payroll/DemoGatePass/DashboardWindow",
//           },
//           {
//             title: "DemoGatepass Request |",
//             key: " 2.10.2",
//             url: "/autovyn/payroll/DemoGatePass",
//           },
//           {
//             title: "DemoGatepass Approval |",
//             key: " 2.10.3",
//             url: "/autovyn/payroll/DemoGatePass/approvergrid",
//           },
//           {
//             title: "Guard View |",
//             key: " 2.10.4",
//             url: "/autovyn/payroll/DemoGatePass/GuardView",
//           },
//           {
//             title: "Report |",
//             key: " 2.10.6",
//             url: "/autovyn/payroll/DemoGatePass/Report",
//           },
//           {
//             title: "Ride Wise Report |",
//             key: " 2.10.7",
//             url: "/autovyn/payroll/DemoGatePass/Report/RideWiseReport",
//           },
//         ],
//       },
//       {
//         title: "Manual GetPass |",
//         key: "9.12",
//         url: "/autovyn/preSales/Manual_GetPass",
//         children: [
//           {
//             title: "Manual GetPass |",
//             key: "9.12.1",
//             url: "/autovyn/preSales/Manual_GetPass",
//           },
//           {
//             title: " View Manual GetPass |",
//             key: "9.12.2",
//             url: "/autovyn/preSales/Manual_GetPass/GatePassView",
//           },
//         ],
//       },
//       {
//         title: "Pick & Drop Collection |",
//         key: "4.5",
//         url: "",
//         children: [
//           {
//             title: "In Service Form |",
//             key: "4.5.1",
//             url: "/autovyn/service/PicknDropCollection/InService",
//           },
//           {
//             title: "In Service View |",
//             key: "4.5.2",
//             url: "/autovyn/service/PicknDropCollection/InServiceView",
//           },
//           {
//             title: "Out Service Form |",
//             key: "4.5.3",
//             url: "/autovyn/service/PicknDropCollection/Formsection",
//           },
//           {
//             title: "Out Service View |",
//             key: "4.5.4",
//             url: "/autovyn/service/PicknDropCollection/OutServiceView",
//           },
//           {
//             title: "Pick & Drop View |",
//             key: "4.5.5",
//             url: "/autovyn/service/PicknDropCollection/PickDropView",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     title: "Admin",
//     url: "#",
//     icon: (
//       <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
//         <GrUserAdmin size={30} className="" title="Admin" />
//       </div>
//     ),
//     key: "8",
//     children: [
//       {
//         title: "Admin |",
//         key: "8.1",
//         url: "#",
//         children: [
//           { title: "Company User Rights |", key: "8.1.1", url: "/autovyn/admin/rights" },
//           { title: "User Rights |", key: "8.1.11", url: "/autovyn/admin/UserLevelRights" },
//           { title: "Dealer Rights |", key: "8.1.10", url: "/autovyn/admin/DealerRights" },

//           {
//             title: "User Excel Import |",
//             key: "8.1.6",
//             url: "/autovyn/admin/userexcelimport",
//           },
//           {
//             title: "User Rights Excel Import |",
//             key: "8.1.7",
//             url: "/autovyn/admin/userrightsexcel",
//           },
//           {
//             title: "MessageView |",
//             key: "8.1.8",
//             url: "/autovyn/admin/MessageView",
//           },
//           {
//             title: "ApiVerification |",
//             key: "8.1.9",
//             url: "/autovyn/admin/ApiVerification",
//           },
//           {
//             title: "Release Notes Form |",
//             key: "8.1.12",
//             url: "/autovyn/admin/release_notes",
//           },
//         ],
//       },
//       {
//         title: "HRMS |",
//         key: "8.2",
//         url: "#",
//         children: [
//           {
//             title: "Profile Update |",
//             key: "8.2.1",
//             url: "/autovyn/admin/mandatory",
//           },
//           {
//             title: "Attendance Status |",
//             key: "8.2.2",
//             url: "/autovyn/admin/AttendanceStatus",
//           },
//         ],
//       },
//       {
//         title: "Cost Sheet |",
//         key: "8.3",
//         url: "#",
//         children: [
//           {
//             title: "ICM |",
//             key: "8.3.1",
//             url: "/autovyn/sales/icmCostSheet/mainPage",
//           },
//           {
//             title: "ICM Payable Ledger Mapper |",
//             key: "8.3.2",
//             url: "/autovyn/sales/ICMPayableMapper",
//           },
//         ],
//       },
//       {
//         title: "Approval Matrix |",
//         key: "8.4",
//         url: "#",
//         children: [
//           {
//             title: "Approval Matrix |",
//             key: "8.1.2",
//             url: "/autovyn/admin/approvalrights",
//           },
//           {
//             title: "Hierarchy Window |",
//             key: "8.1.3",
//             url: "/autovyn/admin/HierarchyWindow",
//           },
//           {
//             title: "Hierarchy Window Loaction Wise |",
//             key: "8.1.4",
//             url: "/autovyn/admin/HierarchyByLocation",
//           },
//           {
//             title: "Approval Matrix Excel Import |",
//             key: "8.1.5",
//             url: "/autovyn/admin/approvalmatrixexcel",
//           },
//         ],
//       },
//     ],
//   },
// ];
