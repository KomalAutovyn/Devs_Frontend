"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import Ainput from "@/components/atoms/Input";
import Swal from "sweetalert2";

const columns = [
  { Header: "SrNo", accessor: "Tran_Id", Cell: ({ row }) => row.index + 1 },
  { Header: "DMS Invoice No", accessor: "Inv_No" },
  {
    Header: "Invoice Date",
    accessor: "Inv_dt",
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
  { Header: "Customer Name", accessor: "Customer_Name" },
  { Header: "Model Name", accessor: "Model" },
  { Header: "Chassis No.", accessor: "Chassis" },
  { Header: "DMS Executive Name", accessor: "DSE" },
  { Header: "Cust_Id", accessor: "Customer_id" },
  { Header: "Bal. Amt", accessor: "Inv_Amt" },
];
const Table4 = () => {
  const { formData, setFormData } = useFormData();
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();

  function getFinancialYearRange() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1; // JavaScript months: Jan = 0, Dec = 11
  
    // If current month is April (4) or after, start year is current year
    // Else, we are still in the previous financial year
    const fromYear = month >= 4 ? year : year - 1;
    const toYear = fromYear + 1;
  
    // Format the date as yyyy-mm-dd
    const formatDate = (y, m, d) => {
      const mm = String(m).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      return `${y}-${mm}-${dd}`;
    };
  
    return {
      Date_From: formatDate(fromYear, 4, 1),     // 01-April-fromYear
      Date_To: formatDate(toYear, 3, 31),        // 31-March-toYear
    };
  }

  const [dates, setDates] = useState(getFinancialYearRange());

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    try {
      setIsLoading(true)
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/IcmPendingList`,
        {
          DateFrom: dates?.Date_From,
          DateTo: dates?.Date_To,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      console.log(result?.data,`result?.data`)
      setTabledata(result?.data?.Result);
      setIsLoading(false)
    } catch (error) {
      setIsLoading(false)
      console.error("An error occurred:", error);
    }
  };

  useEffect(() => {
    data();
  }, []);

  const onDoubleClick = async (row) => {
    console.log(row, "aaaa");
    router.push(`/autovyn/sales/ICM_Cost_Sheet/mainPage?CUSTID=${row?.Customer_id}&Inv_No=${row?.Inv_No}`);
  };

  const router = useRouter();
  const back = () => {
    router.push("/autovyn/truevalue/manualmain");
  };

  const [rowCount, setRowCount] = useState(0);

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                ICM PENDING LIST
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                BACK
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
              value={dates.Date_From}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="Date_To"
              value={dates.Date_To}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>

          <div className="col-span-12 "></div>
          <div className="md:col-span-3 col-span-12 font-semibold text-exit">
            No. of Entries: {rowCount}
          </div>
          <div className="col-span-12 -mt-0 md:-mt-10">
            <div>
              <DataTable
                columns={columns}
                data={tabledata}
                onRowDoubleClick={onDoubleClick}
                onRowCountChange={setRowCount}
                filterPosition="FilterData"
                numericFilterColumns={[]}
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
