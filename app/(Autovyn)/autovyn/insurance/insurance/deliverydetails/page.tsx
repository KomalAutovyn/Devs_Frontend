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

const options = [
  { label: "Pending Entry", value: "2" },
  { label: "Already Filled", value: "1" },
];

const PolicyRenTypeoption = [
  {
    label: "Insurance Renewal -1st Year",
    value: "Insurance Renewal -1st Year",
  },
  {
    label: "Insurance Renewal -2nd Year",
    value: "Insurance Renewal -2nd Year",
  },
];

const columns = [
  { Header: "Sr.", accessor: "SRNo" },
  { Header: "Policy No", accessor: "Policy_No" },
  { Header: "Customer Name", accessor: "Customer_Name" },
  { Header: "Web Policy", accessor: "Web_Policy" },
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
  { Header: "Chassis No", accessor: "Chassis_No" },
  { Header: "Engine No", accessor: "Engine_No" },
  { Header: "Registration No", accessor: "Registration_No" },
  { Header: "Sub Model", accessor: "Sub_Model" },
  { Header: "Customer City", accessor: "Cust_City" },
  { Header: "PinCode", accessor: "PinCode" },
  { Header: "MobileNo", accessor: "MobileNo" },
  { Header: "Policy Renewal Type", accessor: "Policy_Ren_Type" },
  { Header: "Policy Sub Type", accessor: "Policy_Sub_Type" },
];
const page = () => {
  const user = useCurrentUser();
  const Router = useRouter();
  const { toast } = useToast();
  const [tabledata, setTabledata] = useState([]);
  const [filter, setFilter] = useState([]);
  const [PolicyRenType, setPolicyRenType] = useState("all");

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
  const [status, setStatus] = useState("2");
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/deliverydetailsfill`,
        {
          dateFrom: TODATE,
          dateto: FROMDATE,
          status: status,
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
      setFilter(filterData(response?.data, status));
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

  function filterData(dataArray, status) {
    if (status === "1") {
      // Filter where Cre_Code is not null
      return dataArray.filter(
        (item) =>
          item.Delivery_Executive !== null ||
          item.Delivery_Date !== null ||
          item.Delivered !== null
      );
    } else if (status === "2") {
      return dataArray.filter(
        (item) =>
          item.Delivery_Executive === null &&
          item.Delivery_Date === null &&
          item.Delivered === null
      );
    }
  }

  function filterData1(dataArray, Policy_Ren_Type) {
    if (Policy_Ren_Type === "Insurance Renewal -1st Year") {
      return dataArray.filter(
        (item) => item.Policy_Ren_Type === "Insurance Renewal -1st Year"
      );
    } else if (Policy_Ren_Type === "Insurance Renewal -2nd Year") {
      return dataArray.filter(
        (item) => item.Policy_Ren_Type !== "Insurance Renewal -1st Year"
      );
    } else {
      return dataArray; // If the value is neither 1st nor 2nd year, return all data
    }
  }

  const handleclick = async () => {
    setPolicyRenType(null);
    setTabledata([]);
    await fetchData();
  };

  const handleRowDoubleClick = (rowData) => {
    console.log(rowData, "kjh");
    Router.push(
      `/autovyn/insurance/insurance/LeadEntry?a=${rowData.SRNo}&b=3&c=null`
    );
  };

  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };

  const handleselectchange1 = (name: string, value: number) => {
    setPolicyRenType(value);
    setFilter(filterData1(tabledata, value));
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
                Delivery Details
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
        <div className="grid grid-cols-12 gap-2 p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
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

          <div className="col-span-12 md:col-span-3 sm:col-span-6">
            <SelectSearch
              title={"status"}
              options={options}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div>
          <div className="col-span-12 md:col-span-3 sm:col-span-6">
            <SelectSearch
              title={"Renewal Type"}
              options={PolicyRenTypeoption}
              name={"Policy_Ren_Type"}
              selectedValue={PolicyRenType}
              handleInputChange={handleselectchange1}
            />
          </div>
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
            <Button variant={"save"} className="mt-6" onClick={handleclick}>
              show data
            </Button>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4">
          Total Leads :- {filter.length}
        </div>
        <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
          <div className="p-2">
            <DataTable
              columns={columns}
              data={filter}
              height="350px"
              selectValue={"UTD"}
              showRejectButton={true}
              onRowDoubleClick={handleRowDoubleClick}
              excelname={"Delivery_Data"}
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
