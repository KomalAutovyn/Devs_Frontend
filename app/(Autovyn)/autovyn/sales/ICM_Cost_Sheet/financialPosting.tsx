// import Simpaletable from "@/components/Templates/simpaltable";
// import Einput from "@/components/atoms/Einput";
// import { useFormData } from "./Context/FormDataContext";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import { useCurrentUser } from "@/app/hooks/use-current-user";
// import Acheckbox from "@/components/atoms/Checkbox";
// import { EButton } from "@/components/atoms/Ebutton";
// import Swal from "sweetalert2";
// import HashloaderComponent from "@/components/Templates/hashloader";
// import Eselect from "@/components/atoms/Eselect";
// import { useRouter } from "next/navigation";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog2";
// import ImageAntd from "@/components/atoms/imageAntd";
// import Image from "next/image";
// import SmallTitle from "@/components/atoms/smallTitle";
// import IcmFixTable from "./icmFixTable";
// import FpTable from "./fpTable";
// import XsTitle from "@/components/atoms/xsTitle";
// import Tabs from "@mui/material/Tabs";
// import Tab from "@mui/material/Tab";
// import Box from "@mui/material/Box";
// import { useTheme } from "next-themes";
// import { CSSTransition, SwitchTransition } from "react-transition-group";
// import DynamicTable from "@/components/atoms/DynamicTable";
// const columns = [
//   { Header: "Receipt No", accessor: "rcp_no" },
//   {
//     Header: "Receipt Date",
//     accessor: (row) => {
//       const date = new Date(row.Acnt_Date);
//       return date.toISOString().split("T")[0];
//     },
//   },
//   {
//     Header: "Amount",
//     accessor: "Post_Amt",
//     Cell: ({ value }) => parseFloat(value).toFixed(2),
//     align: "right",
//   },
//   { Header: "Instrument No.", accessor: "Chq_No" },
//   {
//     Header: "Inst. Date",
//     accessor: (row) => {
//       if (row.Chq_Date) {
//         const date = new Date(row.Chq_Date);
//         return date.toISOString().split("T")[0];
//       }
//       return "";
//     },
//   },
//   {
//     Header: "Clearing Date",
//     accessor: (row) => {
//       if (row.Bank_Date) {
//         const date = new Date(row.Bank_Date);
//         return date.toISOString().split("T")[0];
//       }
//       return "";
//     },
//   },
// ];

// const FinancialPosting = (DropDownData) => {

//   function showSideAlert(message: any, type: any) {
//     const Toast = Swal.mixin({
//       toast: true,
//       position: "bottom-end",
//       showConfirmButton: false,
//       timer: 3000,
//       timerProgressBar: true,
//       customClass: {
//         container: "side-alert-container",
//         popup: `side-alert-${type}`,
//         title: "side-alert-title",
//         icon: "side-alert-icon",
//       },
//     });

//     Toast.fire({
//       icon: type,
//       title: message,
//     });
//   }
//   const user = useCurrentUser();
//   const { formData, setFormData } = useFormData();
//   const [isLoading, setIsLoading] = useState(false);
//   const hardcodedHeaders = [
//     { Header: "Ins. Amount" },
//     { Header: "EW Amount" },
//     { Header: "CCP Amount" },
//     { Header: "MGA Amount" },
//     { Header: "RTO (Permanent)" },
//     { Header: "Choice No. Chrgs" },
//     { Header: "C/Off Charges" },
//     { Header: "RTO (Temp.)" },
//     { Header: "Facilitation Voucher" },
//     { Header: "Fastag Chrgs" },
//     { Header: "Nexa/Auto Card" },
//     { Header: "Parking Tax" },
//     { Header: "Credit Card Chrgs" },
//     { Header: "PAN Card Chrgs" },
//     { Header: "Teflon Chrgs" },
//     { Header: "Other Charges" }
//   ];

//   // Ensure tableData contains these hardcoded headers
//   const [tableData, setTableData] = useState(
//     hardcodedHeaders.map((item) => ({ ...item, _02: "", _03: "", _04: "" }))
//   );
//   const [tableData1, setTableData1] = useState([]);

//   const handleinput = (name, value) => {
//     if (name === "SALE_REMARKS" || name == "SALE_DATE" || name == "DMS_DOC") {
//       setFormData((prevData) => ({
//         ...prevData,
//         Created_by: user?.name,
//         TvIcmMst: {
//           ...prevData.TvIcmMst,
//           [name]: value,
//         },
//         TvIcmDtl: {
//           ...prevData.TvIcmDtl,
//           GSTINC: true,
//           [name]: value,
//         },
//       }));
//     }
//     const numericValue = Number(value);
//     if (numericValue <= 5000000000) {
//       setFormData((prevData) => ({
//         ...prevData,
//         Created_by: user?.name,
//         TvIcmMst: {
//           ...prevData.TvIcmMst,
//           [name]: value,
//         },
//         TvIcmDtl: {
//           ...prevData.TvIcmDtl,
//           GSTINC: true,
//           [name]: value,
//         },
//       }));
//     }
//     localStorage.setItem("formData", JSON.stringify(formData));
//   };

//   const router = useRouter();

//   const trimTimeFromIsoDate = (isoDate) => {
//     if (!isoDate) return "";
//     const datePart = isoDate.split("T")[0];
//     return datePart;
//   };

//   const constraints = {
//     _01: { type: "text" },
//     _02: { type: "number" },
//     _03: { type: "text" },
//     _04: { type: "DATE" },
//   };
//   const columnsShow = ["Header", "ICM Amount", "Post Amt", "Post Date"];
//   const columns = ["_02", "_03", "_04"];
//   const constraints1 = {
//     _01: { type: "number" },
//     _02: { type: "text" },
//   };
//   const columnsShow1 = ["Posting Ledger Account", "Posting Narration"];
//   const columns1 = ["_01", "_02"];

//   return (
//     <>
//       <div className="grid grid-cols-12 gap-x-2  max-h-[400px] overflow-y-auto">
//         <div className="lg:col-span-12 md:col-span-12 col-span-12 shadow-md">
//           <div className="grid grid-cols-12 gap-x-2 mt-2 ">
//             <div className="lg:col-span-7 md:col-span-6 col-span-12">
//               <FpTable
//                 columns={columns}
//                 columnsShow={columnsShow}
//                 tableData={tableData}
//                 setTableData={setTableData}
//                 constraints={constraints}
//                 rows={16}
//                 showSr={false}
//               />
//             </div>
//             <div className="lg:col-span-5 md:col-span-6 col-span-12 w-full">
//               <IcmFixTable
//                 columns={columns1}
//                 columnsShow={columnsShow1}
//                 tableData={tableData1}
//                 setTableData={setTableData1}
//                 constraints={constraints1}
//                 rows={16}
//                 showSr={false}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//       <HashloaderComponent isLoading={isLoading} />
//     </>
//   );
// };
// export default FinancialPosting;

{
  /* <div className="lg:col-span-1 md:col-span-6 col-span-12 w-full">
              <EButton
                className="flex flex-col justify-center items-center w-10 h-28 gap-0 text-xs"
                variant={"save"}
              >
                <span>S</span>
                <span>U</span>
                <span>B</span>
                <span>M</span>
                <span>I</span>
                <span>T</span>
              </EButton>
            </div> */
}

import React, { useEffect, useState } from "react";
import { IoMdCheckboxOutline } from "react-icons/io";
import { MdAddChart } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";
import { useFormData } from "./Context/FormDataContext";
import { useToast } from "@/components/ui/use-toast";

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

const FinancialPostingTable = () => {
  const { formData, setFormData } = useFormData();
  const { toast } = useToast();
  const headers = ["HEADER", "ICM AMOUNT", "POST AMOUNT", "POST DATE", "POST"];

  const initialData = [
    "Ins. Amount",
    "EW Amount",
    "CCP Amount",
    "MGA Amount",
    "RTO (Permanent)",
    "Choice No. Chrgs",
    "C/Off Charges",
    "RTO (Temp.)",
    "Facilitation Voucher",
    "Fastag Chrgs",
    "Nexa/Auto Card",
    "Parking Tax",
    "Credit Card Chrgs",
    "PAN Card Chrgs",
    "Teflon Chrgs",
    "Other Charges",
  ];

  const [tableData, setTableData] = useState(
    () =>
      formData.FinancialPosting?.length > 0
        ? formData.FinancialPosting
        : initialData.map((header) => ({
            header,
            icmAmt: "",
            postAmt: "",
            postDate: "",
          }))
  );

  useEffect(() => {
    if (!formData.IcmDtl) return;

    setTableData((prevTableData) =>
      prevTableData.map((row) => {
        switch (row.header) {
          case "Ins. Amount":
            return { ...row, icmAmt: formData.IcmDtl?.Ins_Pric || "" };
          case "EW Amount":
            return { ...row, icmAmt: formData.IcmDtl?.EW_Pric || "" };
          case "CCP Amount":
            return { ...row, icmAmt: formData.IcmDtl?.PPC_Chrgs || "" };
          case "MGA Amount":
            return { ...row, icmAmt: formData.IcmDtl?.MGA_Pric || "" };
          case "RTO (Permanent)":
            return { ...row, icmAmt: formData.IcmDtl?.RTO_Pric || "" };
          case "Choice No. Chrgs":
            return { ...row, icmAmt: formData.IcmDtl?.Choice_No || "" };
          case "C/Off Charges":
            return { ...row, icmAmt: formData.IcmDtl?.RC_Card || "" };
          case "RTO (Temp.)":
            return { ...row, icmAmt: formData.IcmDtl?.RTO_Pric2 || "" };
          case "Fastag Chrgs":
            return { ...row, icmAmt: formData.IcmDtl?.FasTag || "" };
          case "Nexa/Auto Card":
            return { ...row, icmAmt: formData.IcmDtl?.Nexa_Card || "" };
          case "Parking Tax":
            return { ...row, icmAmt: formData.IcmDtl?.Parking_Tax || "" };
          case "Credit Card Chrgs":
            return { ...row, icmAmt: formData.IcmDtl?.Card_Charges || "" };
          case "PAN Card Chrgs":
            return { ...row, icmAmt: formData.IcmDtl?.PAN_Card || "" };
          case "Teflon Chrgs":
            return { ...row, icmAmt: formData.IcmDtl?.NonMGA_Chrgs || "" };
          case "Other Charges":
            return { ...row, icmAmt: formData.IcmDtl?.Seva_Oth || "" };
          default:
            return row;
        }
      })
    );
  }, [formData.IcmDtl]);

  // const handleIcmAmountChange = (index, value) => {
  //   const updatedTableData = tableData.map((row, rowIndex) =>
  //     rowIndex === index ? { ...row, icmAmt: value } : row
  //   );
  //   setTableData(updatedTableData);
  // };
  const handlePostAmountChange = (index, value) => {
    const updatedTableData = tableData.map((row, rowIndex) =>
      rowIndex === index ? { ...row, postAmt: value } : row
    );
    setTableData(updatedTableData);
  };

  const handlePostDateChange = (index, value) => {
    const updatedTableData = tableData.map((row, rowIndex) =>
      rowIndex === index ? { ...row, postDate: value } : row
    );
    setTableData(updatedTableData);
  };


  // useEffect(() => {
  //   const calculateDifference = () => {
  //     const selectedHeaders = ["RTO (Permanent)", "Choice No. Chrgs", "C/Off Charges", "RTO (Temp.)"];
  
  //     const icmTotal = tableData
  //       .filter(row => selectedHeaders.includes(row.header))
  //       .reduce((sum, row) => sum + (parseFloat(row.icmAmt) || 0), 0);
  
  //     const postTotal = tableData
  //       .filter(row => selectedHeaders.includes(row.header))
  //       .reduce((sum, row) => sum + (parseFloat(row.postAmt) || 0), 0);
  
  //     const difference = icmTotal - postTotal;
  

  //     return difference;
  //   };
  
  //   setTableData((prevTableData) =>
  //     prevTableData.map((row) =>
  //       row.header === "Facilitation Voucher" ? { ...row, postAmt: calculateDifference() } : row
  //     )
  //   );
  // }, [tableData]);
  




  return (
    <div className="grid grid-cols-12 gap-2 p-2" style={{ height: "550px" }}>
      <div
        className="col-span-7 overflow-auto flex flex-col"
        style={{ maxHeight: "400px", overflowX: "auto" }}
      >
        <table className="w-full border-collapse border border-gray-300 text-sm flex-grow">
          <thead className="sticky top-0 bg-white border dark:bg-primary dark:bg-opacity-10 z-1">
            <tr>
              {headers.map((header, index) => (
                <th key={index} className="border text-center uppercase">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, rowIndex) => (
              <tr key={rowIndex} className="border border-gray-300">
                <td className="border">{row.header}</td>
                <td className="border">
                  <input
                    type="text"
                    className="flex h-6 w-full dark:bg-input bg-white text-center text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={row.icmAmt}
                    disabled
                    // onChange={(e) => handleIcmAmountChange(rowIndex, e.target.value)}
                    // disabled={
                    //   !(
                    //     row.header == "Choice No. Chrgs" ||
                    //     row.header == "C/Off Charges"
                    //   )
                    // }
                  />
                </td>
                <td className="border">
                  <input
                    type="text"
                    className="flex h-6 w-full dark:bg-input bg-white text-center text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={row.postAmt}
                    onChange={(e) => handlePostAmountChange(rowIndex, e.target.value)}
                    disabled={
                      row.header == "Facilitation Voucher" ||
                      row.header == "MGA Amount" ||
                      row.header == "Fastag Chrgs"
                    }
                  />
                </td>
                <td className="border">
                  <input
                    type="date"
                    className="flex h-6 w-full dark:bg-input bg-white text-sm"
                    value={row.postDate}
                    onChange={(e) => handlePostDateChange(rowIndex, e.target.value)}
                  />
                </td>
                <td className="flex justify-between gap-2 mx-1 mt-1">
                  <input type="checkbox" name={"GSTINC"} />
                  <button title="Save">
                    <MdAddChart />
                  </button>
                  <button title="Edit">
                    <FaEdit />
                  </button>
                  <button title="Cancel">
                    <FaRegCopyright />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className="col-span-5 overflow-auto"
        style={{ maxHeight: "400px", overflowX: "auto" }}
      >
        <table className="w-full border-collapse border border-gray-300 text-sm">
          <thead className="sticky top-0 bg-white border dark:bg-primary dark:bg-opacity-10 z-1">
            <tr>
              <th className="border text-center uppercase">
                Posting Ledger Account
              </th>
              <th className="border text-center uppercase">Posting</th>
            </tr>
          </thead>
          <tbody>
            {Array(16)
              .fill(0)
              .map((_, index) => (
                <tr key={index} className="border border-gray-300">
                  <td className="border">
                    <input type="text" className="flex h-6 w-full dark:bg-input bg-white text-sm" />
                  </td>
                  <td className="border">
                    <input type="text" className="flex h-6 w-full dark:bg-input bg-white text-sm" />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {/* <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="number"
            title="Consumer Offer"
            name="Cons_Disc1"
            value={formData.IcmDtl?.Cons_Disc1}
            // handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="date"
            title="MI Due Date"
            name="MI1_Date"
            value={formData.IcmDtl?.MI1_Date}
            // handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="date"
            title="MI Due Date"
            name="MI2_Date"
            value={formData.IcmDtl?.MI2_Date}
            // handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="number"
            title="RIPS Support - 1"
            name="RIPS1_Disc"
            value={formData.IcmDtl?.RIPS1_Disc}
            // handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="number"
            title="RIPS Support - 2"
            name="RIPS2_Disc"
            value={formData.IcmDtl?.RIPS2_Disc}
            // handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="number"
            title="RIPS Support - 3"
            name="RIPS3_Disc"
            value={formData.IcmDtl?.RIPS3_Disc}
            // handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="number"
            title="MDS Offer"
            name="MDS_Offer"
            value={formData.IcmDtl?.MDS_Offer}
            // handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="number"
            title="MGA Discount"
            name="Buffer_Disc"
            value={formData.IcmDtl?.Buffer_Disc}
            // handleInputChange={handlIinput}
          />
        </div> */}
    </div>
  );
};

export default FinancialPostingTable;
