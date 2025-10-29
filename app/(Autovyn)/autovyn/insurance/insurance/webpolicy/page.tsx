"use client";
import { Button } from "@/components/ui/button";
import Ainput from "../../Input";
import SelectSearch from "../../Select";
import React, { useEffect, useState } from "react";
import { FaShieldAlt, FaUsers } from "react-icons/fa";
import DataTable from "../../reactTable";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { useDateRange } from "@/app/hooks/use-date-range";

const columns = [
  { Header: "Sr.", accessor: "SRNo" },
  { Header: "Policy No", accessor: "Policy_No" },
  { Header: "Customer Name", accessor: "Customer_Name" },
  { Header: "Cre Name", accessor: "CRE_NAME" },
  {
    Header: "Policy Due",
    accessor: "Policy_Due",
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
  { Header: "Registration No", accessor: "Registration_No" },
  { Header: "Chassis No", accessor: "Chassis_No" },
  { Header: "Insurance Company", accessor: "Insu_Comp" },
  { Header: "Payment Reconciliation", accessor: "Payment_Reconciliation" },
  {
    Header: "Reconciliation Instrument No",
    accessor: "Reconciliation_Instrument_No",
  },
  {
    Header: "Reconciliation Instrument Drawn On",
    accessor: "Reconciliation_Instrument_Drawn_On",
  },
  {
    Header: "Reconciliation Instrument Date",
    accessor: "Reconciliation_Instrument_Date",
  },
  {
    Header: "Reconciliation Instrument Amount",
    accessor: "Reconciliation_Instrument_Amount",
  },
];
const page = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [tabledata, setTabledata] = useState([]);

  const [dateRange, setDateRange] = useDateRange();
  const [FROMDATE, setCirrentdate] = useState(
    dateRange.to ||
      new Date(new Date().setMonth(new Date().getMonth() + 2))
        .toISOString()
        .substring(0, 10)
  );

  const [TODATE, setOneMonthAgo] = useState(
    dateRange.from ||
      new Date(new Date().setMonth(new Date().getMonth()))
        .toISOString()
        .substring(0, 10)
  );
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/PolicyView`,
        {
          dateFrom: TODATE,
          dateto: FROMDATE,
          user_code: user?.name,
          branch: user?.branch,
        },

        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setTabledata(response?.data);
    } catch (err) {
      console.log(err);
    }
  };
  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };

  const handleclick = async () => {
    setTabledata([]);
    await fetchData();
  };
  const handleRowDoubleClick = (row) => {
    console.log(row);
  };

  return (
    <div className="grid grid-cols-12">
      <div className="col-span-12">
        <div className="rounded-t bg-white dark:bg-dark mb-0 py-1">
          <div className="flex items-center justify-between px-2 md:col-span-3">
            {/* Left section with icon + title */}
            <div className="flex items-center">
              <FaShieldAlt size={34} title="Payroll" />
              <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                Web Policy
              </h1>
            </div>

            {/* Right section with Back button */}
            <Button
              variant="print"
              onClick={() => window.history.back()}
              className="ml-auto"
            >
              Back
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-2  p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
            <Ainput
              value={TODATE}
              name="TODATE"
              type={"date"}
              title={"date from"}
              handleInputChange={OneMonthagodate}
            />
          </div>
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
            <Ainput
              value={FROMDATE}
              name="FROMDATE"
              type={"date"}
              title={"date to"}
              handleInputChange={handlecurrentdate}
            />
          </div>
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
            <Button variant={"save"} className="mt-6" onClick={handleclick}>
              show data
            </Button>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4">
          Total Leads :- {tabledata.length}
        </div>
        <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
          <div className="p-2">
            <DataTable
              columns={columns}
              data={tabledata}
              height="350px"
              selectValue={"UTD"}
              showRejectButton={true}
              onRowDoubleClick={handleRowDoubleClick}
              excelname={"Web_Policy_Data"}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
