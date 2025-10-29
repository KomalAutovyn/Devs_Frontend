"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaBoxOpen, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import HashloaderComponent from "@/components/Templates/hashloader";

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
  const [excelfile, setFile] = useState();
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const formatDate = (dateString: string) => {
    if (!dateString) {
      return null;
    }
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return null;
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };
  const [formData1, setFormData1] = useState({
    IMPORT_DATE: formatDate(new Date()),
  });
  let fileInputRef = useRef(null);
  const [message, setmessage] = useState({
    Inserted: '',
    NonInserted: '',
    Total: ''
  })

  const handleButtonClick = async () => {
    setmessage({
      Inserted: '',
      NonInserted: '',
      Total: ''
    })
    if (typeof user?.branch === "string") {
      showSideAlert("Cannot Import Data in MultiLocation", "info");
      return;
    }
    if (!excelfile) {
      showSideAlert("Please select Excel File", "warning");
      return;
    }
    try {
      setisLoadingonpage(true);
      const formData = new FormData();
      formData.append("excel", excelfile, excelfile.name);
      formData.append("created_by", user?.name);
      formData.append("USR_CODE", user?.id);
      formData.append("Loc_Code", user?.branch);
      formData.append("IMPORT_DATE", formData1.IMPORT_DATE);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/workshop_incentive/Labour_Analysis_Reportimport_SA`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      const { Type, Message, File, FileName, Inserted, NonInserted, Total } = response.data;
      setmessage({
        Inserted: Inserted,
        NonInserted: NonInserted,
        Total: Total
      })
      showSideAlert(Message, Type);
      // Decode Base64 back to binary
      const binaryData = atob(File); // Decode Base64
      const uint8Array = new Uint8Array(binaryData.length);
      for (let i = 0; i < binaryData.length; i++) {
        uint8Array[i] = binaryData.charCodeAt(i);
      }
      const blob = new Blob([uint8Array], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      // Trigger file download
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = FileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link)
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
  const handleBack = () => {
    history.back();
  };
  const showdata = async () => {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/workshop_incentive/importformatLabour_Analysis_Report_SA?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };
  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {" "}
            <div className="flex">
              <FaBoxOpen size={34} className="mt-1" />
              <MediumTitle text="Labour Analysis Report For SA" />
            </div>
            
            <div className="flex gap-2">
              <Button variant={"save"} onClick={showdata}>
                Download Sample
              </Button>
              <Button size={"default"} variant={"print"} onClick={handleBack}>
                back
              </Button>
            </div>
          </div>
        </div>
        <div className="p-4 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl h-[500px]">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6 lg:col-span-4 mt-5">
              <div className="flex flex-wrap items-center gap-4 mt-1">
                <input
                  type="file"
                  className="h-9 w-full md:w-auto flex-1 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus:ring-indigo-400"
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
          <div className="flex flex-col md:flex-row md:items-center gap-0 mt-10">
            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4">
              Total Rows :- {message?.Total}
            </div>

            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-save">
              Imported Rows :- {message.Inserted}
            </div>
            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-exit">
              Non-Imported Rows :- {message.NonInserted}
            </div>
          </div>
        </div>

      </div>


      <HashloaderComponent isLoading={isLoadingonpage} />
    </div>
  );
};

export default Approver2;
