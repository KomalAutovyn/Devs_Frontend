"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaTag, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import HashloaderComponent from "@/components/Templates/hashloader";
import { MdAccountCircle } from "react-icons/md";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 5000,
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

const Approver2 = () => {
  const user = useCurrentUser();
  const showdata = async () => {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemImportFormat?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const [excelfile, setFile] = useState();
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [message, setmessage] = useState({
    Inserted: "",
    NonInserted: "",
    Total: "",
  });
  let fileInputRef = useRef(null);
  const columns1 = [
    {
      Header: "Rejection Reasons",
      accessor: "rejectionReasons",
      Cell: ({ value }) => {
        return <span className="text-exit">{value}</span>;
      },
    },
    { Header: "ITEM CODE", accessor: "ITEM_CODE" },
    { Header: "ITEM NAME", accessor: "ITEM_NAME" },
    { Header: "HSN", accessor: "HSN" },
    { Header: "ITEM TYPE", accessor: "ITEM_TYPE" },
    { Header: "PRODUCT TYPE", accessor: "PRODUCT_TYPE" },
    { Header: "ITEM TYPE DEPT", accessor: "ITEM_TYPE_DEPT" },
    { Header: "ITEM CATEGORY", accessor: "ITEM_CATEGORY" },
    { Header: "CLASSIFICATION", accessor: "CLASSIFICATION" },
    { Header: "BIN LOC", accessor: "BIN_LOC" },
    { Header: "GST RATE", accessor: "GST_RATE" },
    { Header: "DLR PRICE", accessor: "DLR_PRICE" },
    { Header: "PURCH PRICE", accessor: "PURCH_PRICE" },
    { Header: "DISCOUNT PERCT", accessor: "DISCOUNT_PERCT" },
    { Header: "SALE PRICE", accessor: "SALE_PRICE" },
    { Header: "MRP PRICE", accessor: "MRP_PRICE" },
    { Header: "OLD PRICE", accessor: "OLD_PRICE" },
    { Header: "UOM", accessor: "UOM" },
    { Header: "ALLOW DECIMAL", accessor: "ALLOW_DECIMAL" },
    { Header: "CONN MODELS", accessor: "CONN_MODELS" },
    { Header: "MARUTI SPECIFIC", accessor: "MARUTI_SPECIFIC" },
    { Header: "IN STOCK QTY", accessor: "IN_STOCK_QTY" },
    { Header: "PREFFERED VENDOR", accessor: "PREFFERED_VENDOR" },
    { Header: "MODEL VARIANT", accessor: "MODEL_VARIANT" },
  ];

  const handleButtonClick = async () => {
    try {
      setTabledata([]);
      setisLoadingonpage(true);
      const formData = new FormData();
      formData.append("excel", excelfile, excelfile.name);
      formData.append("created_by", user?.name);
      formData.append("branch", user?.branch);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemImportExcel`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set the content type for Excel files
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const { Type, Message, File, FileName, Inserted, NonInserted, Total } =
        response.data;
      setmessage({
        Inserted: Inserted,
        NonInserted: NonInserted,
        Total: Total,
      });
      showSideAlert(Message, Type);

      console.log(response, "response");
      const binaryData = atob(File); // Decode Base64
      const uint8Array = new Uint8Array(binaryData.length);
      for (let i = 0; i < binaryData.length; i++) {
        uint8Array[i] = binaryData.charCodeAt(i);
      }
      const blob = new Blob([uint8Array], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = FileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setisLoadingonpage(false);
    } catch (error) {
      showSideAlert(
        error?.response?.data?.Message || "Error! Invalid Format",
        "error"
      );
      setisLoadingonpage(false);

      console.error("Error uploading file:", error);
    }
  };
  // const handleChange = (event) => {
  //   const file = event.target.files[0];
  //   setFile(file);
  // };

  const handleChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const extension = file.name.split(".").pop().toLowerCase();
      if (extension === "xlsx" || extension === "xls") {
        setFile(file);
      } else {
        setFile(null);
        fileInputRef.current.value = "";
        alert("Please select a valid Excel file.");
      }
    }
  };
  const abcd = () => {};
  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 gap-2  rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center">
              <FaTag size={20} className="mt-1" title="Payroll" />
              <MediumTitle text="Item Master Excel Import" />
            </div>

            {/* Buttons on the right */}
            <div className="flex gap-2">
              <Button variant={"save"} onClick={showdata}>
                Download Sample
              </Button>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>

        <div className="p-3 dark:bg-primary dark:bg-opacity-10">
          <div className="flex gap-4">
            <input
              type="file"
              className="lg:w-1/4 md:w-1/2 flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              accept=".xlsx, .xls"
              onChange={handleChange}
              ref={fileInputRef}
            />
            <Button variant={"save"} onClick={handleButtonClick}>
              Import
            </Button>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4">
        Total Rows :- {message?.Total}
      </div>

      <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-save">
        Imported Rows :- {message.Inserted}
      </div>
      <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-exit">
        Non-Imported Rows :- {message.NonInserted}
      </div>

      {/* <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
        <div className="">
          <DataTable
            onRowDoubleClick={abcd}
            columns={columns1}
            selectValue="UTD"
            data={tabledata}
            height="350px"
            filterPosition="FilterData"
                            numericFilterColumns={[]}
          />
        </div>
      </div> */}
      <HashloaderComponent isLoading={isLoadingonpage} />
    </div>
  );
};

export default Approver2;
