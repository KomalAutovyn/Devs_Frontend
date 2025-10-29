"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "./_BookingTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";
import SelectSearch from "@/components/atoms/Select";

const columns1 = [
  { Header: "Sr No", accessor: "UTD" },
  { Header: "Booking Id", accessor: "Trans_ID" },
  { Header: "Customer Id", accessor: "CUST_ID" },

  {
    Header: "Booking Date",
    accessor: "Trans_Date",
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
    Header: "Discount Entry Date",
    accessor: "Curr_Date",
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
  ,
  { Header: "Model Variant", accessor: "Modl_Name" },
  { Header: "Model Color", accessor: "Color" },
  { Header: "Customer Name", accessor: "Cust_Name" },
  { Header: "Branch", accessor: "godw_name" },
  { Header: "Req Gen", accessor: "isgd" },
  {
    Header: "Approver 1",
    accessor: "status1",
    Cell: ({ value, row }) => {
      if (row.original.isgd === "Yes") {
        switch (value) {
          case null:
            return "Pending";
          case 1:
            return "Approved";
          case 0:
            return "Rejected";
          default:
            return "";
        }
      } else {
        return ""; // Return an empty string if isgd is not "Yes"
      }
    },
  },
  { Header: "Approver 1 Name", accessor: "Approver_1" },
  { Header: "Approver 1 Remark", accessor: "Appr_1_Remark" },
  {
    Header: "Approver 1 Date",
    accessor: "appr_1_date",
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
    Header: "Approver 2",
    accessor: "status2",
    Cell: ({ value, row }) => {
      if (row.original.isgd === "Yes" && row.original.status1 == 1) {
        switch (value) {
          case null:
            return "Pending";
          case 1:
            return "Approved";
          case 0:
            return "Rejected";
          default:
            return "";
        }
      } else {
        return ""; // Return an empty string if isgd is not "Yes"
      }
    },
  },
  { Header: "Approver 2 Name", accessor: "Approver_2" },
  { Header: "Approver 2 Remark", accessor: "Appr_2_Remark" },
  {
    Header: "Approver 2 Date",
    accessor: "appr_2_date",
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
  { Header: "Cartel", accessor: "Cartel" },
  { Header: "Buffer", accessor: "Buffer" },
  { Header: "MGA", accessor: "MGA" },
  { Header: "Exchange Support", accessor: "Exchange_Support" },
  { Header: "Additional Discount", accessor: "AdditionalDiscount" },
  { Header: "vas", accessor: "vas" },
  { Header: "Approved Amt", accessor: "Approved_amt" },
  { Header: "Remark", accessor: "Remark" },
  { Header: "Delivery Date", accessor: "DeliveryDate" },
{ Header: "Model Year", accessor: "Year" },
  { Header: "Consumer Offer", accessor: "ConsumerOffer" },
  { Header: "Corporate Offer", accessor: "CorporateOffer" },
  { Header: "Exchange Offer", accessor: "ExchangeOffer" },
  { Header: "Mssf Offer", accessor: "mssfoffer" },
  { Header: "CCP", accessor: "CCP" },
  { Header: "EW", accessor: "EW" },
  { Header: "MGA(MRP)", accessor: "MGA_AMt" },
  { Header: "Fuel Type", accessor: "Fuel_type" },
  { Header: "Car Waiting", accessor: "Car_Waiting" },
  { Header: "Loan Name", accessor: "Loan_Name" },
  { Header: "Insurance", accessor: "Insurance" },
  { Header: "Rto Charges", accessor: "RTOCharges" },
  { Header: "Loyalty Card", accessor: "Loyalty_Card" },
  { Header: "Car Exchange", accessor: "CarExchange" },
  { Header: "Fast Tag", accessor: "FastTeg" },
  { Header: "Customer Type", accessor: "Customer_Type" },
  { Header: "Approval Type", accessor: "Approval_Type" },
  { Header: "Vehicle Ageing", accessor: "Vehicle_Ageing" },
  { Header: "Registration Type", accessor: "registration" },
];

const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false)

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

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());

  const [dateRange, setDateRange] = useDateRange()
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || todayOneMonthBackDate,
    DATE_TO: dateRange.to || currentDate,
    status: 4,
  });

  const Status = [
    {
      value: 4,
      label: "All",
    },
    {
      value: 3,
      label: "Request Not Raised",
    },
    {
      value: 2,
      label: "Pending",
    },
    {
      value: 1,
      label: "Approved",
    },
    {
      value: 0,
      label: "Rejected",
    },
  ];
  const [tabledata, setTabledata] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsClicked(true)
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/viewDiscountReport`,
        {
          multi_loc: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          status: dates.status
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      console.log(result.data, "dkdk")
      setTabledata(result.data);
      setIsClicked(false)

    } catch (err) {
      console.log(err)
      setIsClicked(false)

    }

  };
  const filterdata = () => {
    console.log(dates.Approver2_date, "dates.Approver2_date")
    const date = new Date(dates.Approver2_date);
    date.setMinutes(date.getMinutes() + 330); // Add 5 hours and 30 minutes
    const adjustedDate = date.toISOString().slice(0, 10); // Format as YYYY-MM-DD
    const data = tabledata.filter((item) => item.appr_2_date?.slice(0, 10) == adjustedDate)
    setTabledata(data)
  }
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaClipboardCheck size={30} className="" title="Presale" />
                DISCOUNT REPORT - 1
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
          <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>

          <div className="md:col-span-1 mt-6">
            <Button onClick={data} variant={"update"} className="w-full">
              show
            </Button>
          </div>
       

          <div className="md:col-span-3 flex gap-x-2">
            <Ainput
              title="Approver 2 Date"
              type="date"
              name="Approver2_date"
              value={dates.Approver2_date}
              handleInputChange={handleDateChange}
            />
            <Button onClick={filterdata} variant={"print"} className="mt-6">
              show Approver Data
            </Button>
          </div>

          <div className="md:col-span-12">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={() => {
                  console.log("okk");
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />

    </div>
  );
};

export default Discountreport;
