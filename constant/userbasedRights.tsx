import {
  MdAccountBalance,
  MdAdminPanelSettings,
  MdAccountCircle,
} from "react-icons/md";
import { AiOutlineAudit } from "react-icons/ai";
import {
  FaUsers,
  FaCarCrash,
  FaCar,
  FaExchangeAlt,
  FaShieldAlt,
  FaMoneyCheckAlt,
  FaBoxOpen,
  FaTools,
} from "react-icons/fa";
import { RiBankFill } from "react-icons/ri";
import { GrUserAdmin } from "react-icons/gr";
import { GiReceiveMoney } from "react-icons/gi";
import { FaBalanceScale } from "react-icons/fa";
import { list } from "@/app/(Autovyn)/autovyn/admin/Master/MasterList";
export const UbR = [
  {
    title: "Employee Master",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="Account" />
      </div>
    ),
    url: "#",
    key: "1",
    children: [
      {
        title: "Main",
        key: "1.1",
        url: "",
        children: [
          {
            title: "View",
            key: "1.1.1",
            url: "",
          },
          {
            title: "Save",
            key: "1.1.2",
            url: "",
          },
          {
            title: "Update",
            key: "1.1.3",
            url: "",
          },
          {
            title: "Basic Info",
            key: "1.1.4",
            url: "",
          },
          {
            title: "Personal Info",
            key: "1.1.5",
            url: "",
          },
          {
            title: "Salary Details",
            key: "1.1.12",
            url: "",
          },
          {
            title: "Education/Skills",
            key: "1.1.6",
            url: "",
          },
          {
            title: "Seperation",
            key: "1.1.7",
            url: "",
          },
          {
            title: "Others",
            key: "1.1.8",
            url: "",
          },
          {
            title: "Emp.Access",
            key: "1.1.9",
            url: "",
          },
          {
            title: "Doc Upload",
            key: "1.1.10",
            url: "",
          },
          {
            title: "Work Details",
            key: "1.1.11",
            url: "",
          },
          {
            title: "Change Salary Details",
            key: "1.1.13",
            url: "",
          },
          {
            title: "Edit Aadhaar & Pan",
            key: "1.1.14",
            url: "",
          },
        ],
      },
      {
        title: "Asset Master",
        key: "1.2",
        url: "/autovyn/account",
        children: [
          {
            title: "View",
            key: "1.2.1",
            url: "",
          },
          {
            title: "Save",
            key: "1.2.2",
            url: "",
          },
          {
            title: "Update",
            key: "1.2.3",
            url: "",
          },
        ],
      },
    ],
  },
  {
    title: "Employee Asset",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="Account" />
      </div>
    ),
    url: "#",
    key: "10",
    children: [
      {
        title: "Employee Asset",
        key: "10.1",
        url: "",
        children: [
          {
            title: "Save",
            key: "10.1.1",
            url: "",
          },
          {
            title: "Update",
            key: "10.1.2",
            url: "",
          },
          {
            title: "Add",
            key: "10.1.3",
            url: "",
          },
          {
            title: "Remove",
            key: "10.1.4",
            url: "",
          },
        ],
      },
    ],
  },
  {
    title: "TV COST SHEET",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="TVCostSheet" />
      </div>
    ),
    url: "#",
    key: "2",
    children: [
      {
        title: "DMS",
        key: "2.1",
        url: "",
        children: [{
          title: "DMS Data Fetch in Manual Entry",
          key: "2.1.1",
          url: "",
        },],
      },
      {
        title: "Manual",
        key: "2.2",
        url: "",
        children: [
          {
            title: "Cancel Purchase Bill",
            key: "2.2.5",
            url: "",
          },
          {
            title: "Cancel Sale Bill",
            key: "2.2.1",
            url: "",
          },
          {
            title: "Edit Purchase ICM",
            key: "2.2.2",
            url: "",
          },
          {
            title: "EW & FSC Amount",
            key: "2.2.3",
            url: "",
          },
          {
            title: "Post",
            key: "2.2.4",
            url: "",
          },
        ],
      },
    ],
  },
  {
    title: "Bodyshop Claim",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="BodyShopClaim" />
      </div>
    ),
    url: "#",
    key: "3",
    children: [
      {
        title: "Entry",
        key: "3.1",
        url: "",
        children: [
          {
            title: "Claim Coordinator",
            key: "3.1.3",
            url: "",
          },
          {
            title: "Gatepass Print",
            key: "3.1.1",
            url: "",
          },
          {
            title: "Verify Claim by Accounts Head",
            key: "3.1.2",
            url: "",
          },
          {
            title: "Only Gatepass",
            key: "3.1.4",
            url: "",
          },
        ],
      },
    ],
  },
  {
    title: "New Car Delivery Tracker(Docket)",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="BodyShopClaim" />
      </div>
    ),
    url: "#",
    key: "4",
    children: [
      {
        title: "Entry",
        key: "4.1",
        url: "",
        children: [
          {
            title: "DSE Section",
            key: "4.1.1",
            url: "",
          },
          {
            title: "EDP Section",
            key: "4.1.2",
            url: "",
          },
          {
            title: "Old Car Exchange",
            key: "4.1.3",
            url: "",
          },
          {
            title: "Car Insurance",
            key: "4.1.4",
            url: "",
          },
          {
            title: "MGA Manager",
            key: "4.1.5",
            url: "",
          },
          {
            title: "Car Finanace",
            key: "4.1.6",
            url: "",
          },
          {
            title: "Accounts Section",
            key: "4.1.7",
            url: "",
          },
          {
            title: "RTO SECTION",
            key: "4.1.8",
            url: "",
          },
          {
            title: "Quality Manager",
            key: "4.1.9",
            url: "",
          },
          {
            title: "DELETE ENTRY",
            key: "4.1.10",
            url: "",
          },
        ],
      },
      {
        title: "Verification",
        key: "4.2",
        url: "",
        children: [
          {
            title: "Docket Verifier",
            key: "4.2.1",
            url: "",
          },
        ],
      },
    ],
  },
  {
    title: "Fuel Management",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="BodyShopClaim" />
      </div>
    ),
    url: "#",
    key: "",
    children: [
      {
        title: "Re-Print Slip",
        key: "5.1",
        url: "",
        children: [
          {
            title: "OTP Reciever",
            key: "5.1.1",
            url: "",
          },
        ],
      },
    ],
  },
  {
    title: "Part Order",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="BodyShopClaim" />
      </div>
    ),
    url: "#",
    key: "6",
    children: [
      {
        title: "USer Right",
        key: "6.1",
        url: "",
        children: [
          {
            title: "Maker",
            key: "6.1.1",
            url: "",
          },
          {
            title: "Manager",
            key: "6.1.2",
            url: "",
          }
        ],
      },
    ],
  },
  {
    title: "Discount",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="BodyShopClaim" />
      </div>
    ),
    url: "#",
    key: "7",
    children: [
      {
        title: "Maruti Offers",
        key: "7.1",
        url: "",
        children: [
          {
            title: "Allow To Make Changes",
            key: "7.1.1",
            url: "",
          },
        
        ],
      },
      {
        title: "Update Approval",
        key: "7.2",
        url: "",
        children: [
          {
            title: "Update Approval",
            key: "7.2.1",
            url: "",
          },
        
        ],
      },
    ],
  },
  {
    title: "Stock Management",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="BodyShopClaim" />
      </div>
    ),
    url: "#",
    key: "8",
    children: [
      {
        title: "Live Stock View",
        key: "8.1",
        url: "",
        children: [
          {
            title: "Allow To  Change Physical Location",
            key: "8.1.1",
            url: "",
          },
          {
            title: "Allow To  Allot/DeAllot Chassis",
            key: "8.1.2",
            url: "",
          },

        ],
      },
    ],
  },
  {
    title: "Demo Car Gatepass",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="DemoCarGatepass" />
      </div>
    ),
    url: "#",
    key: "11",
    children: [
      {
        title: "DemoCar DashBoard",
        key: "11.1",
        url: "",
        children: [
          {
            title: "Upload Images",
            key: "11.1.1",
            url: "",
          },
        ],
      },
    ],
  },
  {
    title: "Payroll",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="Masters" />
      </div>
    ),
    url: "/autovyn/payroll",
    key: "12",
    children: [
      {
        title: "REPORTS",
        key: "12.1",
        url: "",
        children: [
          {
            title: "Single Line Attendance Report",
            key: "12.1.1",
            url: "",
          },
          {
            title: "Multi Line Attendance Report",
            key: "12.1.2",
            url: "",
          },
          {
            title: "Over Time Report",
            key: "12.1.3",
            url: "",
          },
          {
            title: "GatePass Report",
            key: "12.1.4",
            url: "",
          },
          {
            title: "Mobile Attdence Report",
            key: "12.1.5",
            url: "",
          },
          {
            title: "Salary Reports",
            key: "12.1.6",
            url: "",
          },
          {
            title: "Salary Report With All status",
            key: "12.1.7",
            url: "",
          },
          {
            title: "Daily Machine Punching Report",
            key: "12.1.8",
            url: "",
          },
        ],
      }
    ],
  },
  {
    title: "Lead Management",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="General" />
      </div>
    ),
    url: "/autovyn/preSales",
    key: "13",
    children: [
      {
        title: "All Tab",
        key: "13.1",
        url: "",
        children: [
          {
            title: "General Tab Button Right",
            key: "13.1.1",
            url: "",
          },
          {
            title: "Follwup Tab",
            key: "13.1.2",
            url: "",
          },
          {
            title: "Booking Tab",
            key: "13.1.3",
            url: "",
          },
          {
            title: "Allotment Tab",
            key: "13.1.4",
            url: "",
          },
          {
            title: "Cost&Offer Tab",
            key: "13.1.5",
            url: "",
          },
          {
            title: "Lost Sale/Cancellation Tab",
            key: "13.1.6",
            url: "",
          },
          {
            title: "Invoice Tab",
            key: "13.1.7",
            url: "",
          },
          {
            title: "Invoice Cancellation",
            key: "13.1.8",
            url: "",
          },
          {
            title: "Financial Costing Tab",
            key: "13.1.9",
            url: "",
          },
        ],
      },
      {
        title: "Pan And Aadhar Rights",
        key: "13.2",
        url: "",
        children: [
          {
            title: "Pan Number Rights",
            key: "13.2.1",
            url: "",
          },
          {
            title: "Aadhar Number Rights",
            key: "13.2.2",
            url: "",
          },
          {
            title: "Mobile Number Rights",
            key: "13.2.3",
            url: "",
          },
          {
            title: "Create Ledger",
            key: "13.2.4",
            url: "",
          },
        ],
      },
      {
        title: "View Rights",
        key: "13.3",
        url: "",
        children: [
          {
            title: "Manager View Rights",
            key: "13.3.1",
            url: "",
          },
        ],
      },
      {
        title: "Edit Invoice Rights",
        key: "13.4",
        url: "",
        children: [
          {
            title: "Edit Delivery Challan Rights",
            key: "13.4.1",
            url: "",
          },
          {
            title: "Edit Invoice Copy Rights",
            key: "13.4.2",
            url: "",
          },
        ],
      },

    ],
  },
  {
    title: "Insurance",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="Insurance" />
      </div>
    ),
    url: "#",
    key: "14",
    children: [
      {
        title: "CRE Work",
        key: "14.1",
        url: "",
        children: [
          {
            title: "Open/Close Status",
            key: "14.1.1",
            url: "",
          },
        
        ],
      },
    ],
  },
  {
    title: "Inventory Management",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="Inventory Management" />
      </div>
    ),
    url: "#",
    key: "15",
    children: [
      {
        title: "Rights",
        key: "15.1",
        url: "",
        children: [
          {
            title: "Posting Ledger rights",
            key: "15.1.7",
            url: "",
            children: [],
          },
          {
            title: "HSN/SAC rights",
            key: "15.1.1",
            url: "",
            children: [],
          },
          {
            title: "CGST % rights",
            key: "15.1.2",
            url: "",
            children: [],
          },
          {
            title: "SGST % rights",
            key: "15.1.3",
            url: "",
            children: [],
          },
          {
            title: "IGST % rights",
            key: "15.1.4",
            url: "",
            children: [],
          },
          {
            title: "CESS % rights",
            key: "15.1.5",
            url: "",
            children: [],
          },
          {
            title: "Unit Rate rights",
            key: "15.1.6",
            url: "",
            children: [],
          },
          {
            title: "Delete Item rights",
            key: "15.1.7",
            url: "",
            children: [],
          },
        ],
      },
    ],
  },
  {
    title: "Finance Payout",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={34} className="" title="Finance" />
      </div>
    ),
    url: "#",
    key: "16",
    children: [
      {
        title: "AllInvoice View",
        key: "16.1",
        url: "",
        children: [
          {
            title: "Confirmed by A/C",
            key: "16.1.1",
            url: "",
          },
        
        ],
      },
    ],
  },
  {
    title: "Master Rights",
    icon: (
      <></>
    ),
    url: "#",
    key: "9",
    children: list.map((item, index) => ({
      title: item.name,
      key: `9.1.${item?.id}`,
      url: "",
    })),
  },

];
