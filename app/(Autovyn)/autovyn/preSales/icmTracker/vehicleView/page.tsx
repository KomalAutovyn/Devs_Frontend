"use client";

import DataTable from "./datatable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import Ainput from "@/components/atoms/Input";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import { FaClipboardCheck, FaUsers } from "react-icons/fa";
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

const columns = [
  { Header: "Booking ID", accessor: "BOOKING_ID" },
  {
    Header: "BOOKING DATE",
    accessor: "NEWBOOKING_DATE",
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
    Header: "DSE DATE",
    accessor: "NEWDSE_DATE",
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
  { Header: "DSE CODE", accessor: "DSE_NEWCODE" },
  { Header: "DSE NAME", accessor: "DSE_NAME" },
  { Header: "Alloted Model variant", accessor: "ALOT_MOD_VAR" },
  { Header: "Alloted Model Colour", accessor: "ALOT_COLOR" },
  { Header: "Customer Name", accessor: "CUST_NAME" },
  { Header: "Alloted Chassis No.", accessor: "ALOT_CHAS" },
  { Header: "Alloted Engine No.", accessor: "ENG_NO" },
  { Header: "Sale Invoice", accessor: "SALE_INV" },
  { Header: "MSR No.", accessor: "MSR_NO" },
  { Header: "EW No.", accessor: "EW_NO" },
  { Header: "CCP No", accessor: "CCP_NO" },
  { Header: "Fastag No", accessor: "FASTAG_NO" },
  { Header: "MGA Promised Amount", accessor: "MGA_PROM_AMT" },
  { Header: "MGA Total Amount", accessor: "MGA_TOTAL_AMT" },
  { Header: "Insurance Policy no.", accessor: "INC_POLICY_NO" },
  { Header: "GatePass", accessor: "GP_SEQ" },
];

const Table4 = () => {
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();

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

  const data = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/IcmTrackerViewTable`,
        {
          multi_loc: user?.branch,
          EmpCode: user?.EMPCODE,
          DATE_FROM: fromData.DATE_FROM,
          DATE_TO: fromData.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data, "result.data");
      setTabledata(result.data.BscData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // useEffect(() => {
  //   data();
  // }, []);

  const router = useRouter();
  const onDoubleClick = async (row) => {
    let branches = user?.branch;
    if (typeof branches === "string") {
      branches = branches.split(",").map((branch) => branch.trim()); // Convert comma-separated values into an array
    } else if (!Array.isArray(branches)) {
      branches = [branches]; // Wrap single value in an array
    }

    if (branches.length !== 1) {
      showSideAlert("Action Not Performed in Multibranch", "warning");
      return;
    }
    router.push(`/autovyn/preSales/icmTracker?UTD=${row.UTD}`);
  };
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [TableData, setTableData] = useState([]);

  const handleDelete = async () => {
    if (selectedrowdata.length === 0) {
      showSideAlert("Please select at least one row to delete.", "error");
      return;
    }

    const bookingIds = selectedrowdata
      .map((row) => row?.rowData?.BOOKING_ID)
      .filter(Boolean);

    if (bookingIds.length === 0) {
      alert("No valid booking IDs selected.");
      return;
    }
    console.log(user?.branch, "shivam");
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/softDeleteIcmTracker`,
        { bookingIds, EmpCode: user?.EMPCODE, location: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      if (response.data.success) {
        // ✅ Success Alert
        await Swal.fire({
          icon: "success",
          title: "Success",
          text: "Selected booking(s) deleted successfully.",
        });

        // ✅ Re-fetch updated table data
        await data(); // this is your fetch function from useEffect

        // ✅ Clear selection
        setsellectedrowdata([]);
      }
    } catch (error) {
      console.error("Delete error", error);
      showSideAlert("Something went wrong while deleting.", "error");
    }
  };

  const [fromData, setFromData] = useState({
    DATE_FROM: getCurrentDate(),
    DATE_TO: getCurrentDate(-1),
  });

  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                {" "}
                <FaClipboardCheck size={30} className="" title="Presale" />
                <div className="ml-4">Vehicle View</div>
              </div>
              <div className="flex">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  back
                </Button>
              </div>
            </div>
          </div>
          <div
            className="grid grid-cols-12 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
            id="pdfContent"
          >
            <div className="md:col-span-2">
              <Ainput
                title="DATE FROM"
                type="date"
                name="DATE_FROM"
                value={fromData.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="md:col-span-2">
              <Ainput
                title="DATE TO"
                type="date"
                name="DATE_TO"
                value={fromData.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>

            <div className="md:col-span-2 mt-6">
              <Button variant={"save"} onClick={data}>
                show
              </Button>
            </div>
          </div>
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={onDoubleClick}
            selectValue="BOOKING_ID"
            setsellectedrowdata={setsellectedrowdata}
            selectedRows={selectedrowdata}
            check={true}
            height={"350px"}
          />
        </div>
        <div className="mt-4 flex gap-2">
          {" "}
          {/* Added margin-top here */}
          <Button
            variant={"print"}
            onClick={handleDelete}
            disabled={!user?.role1?.includes("4.1.10")}
            className="px-4 py-1"
          >
            DELETE
          </Button>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table4;
