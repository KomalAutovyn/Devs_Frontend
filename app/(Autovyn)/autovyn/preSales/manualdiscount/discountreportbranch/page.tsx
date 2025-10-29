"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";

const columns1 = [
  { Header: "Location", accessor: "location_name" },
  { Header: "Current Month Booking", accessor: "current_total_count" },
  { Header: "Current Month Request Raised", accessor: "current_request_raised" },
  { Header: "Current Month Pending At Approver 1", accessor: "current_pendingat1" },
  { Header: "Current Month Reject By Approver 1", accessor: "current_rejectedby1" },
  { Header: "Current Month Approved By Approver 1", accessor: "current_approvedby1" },
  { Header: "Current Month Pending At Approver 2", accessor: "current_pendingat2" },
  { Header: "Current Month Reject By Approver 2", accessor: "current_rejectedby2" },
  { Header: "Current Month Approved By Approver 2", accessor: "current_approvedby2" },

  { Header: "previous Month Booking", accessor: "previous_total_count" },
  { Header: "previous Month Request Raised", accessor: "previous_request_raised" },
  { Header: "previous Month Pending At Approver 1", accessor: "previous_pendingat1" },
  { Header: "previous Month Reject By Approver 1", accessor: "previous_rejectedby1" },
  { Header: "previous Month Approved By Approver 1", accessor: "previous_approvedby1" },
  { Header: "previous Month Pending At Approver 2", accessor: "previous_pendingat2" },
  { Header: "previous Month Reject By Approver 2", accessor: "previous_rejectedby2" },
  { Header: "previous Month Approved By Approver 2", accessor: "previous_approvedby2" },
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
  });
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
        `${process.env.NEXT_PUBLIC_URL}/manualdiscount/discountreportBranchwise`,
        {
          multi_loc: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      console.log(result.data, "data")
      setTabledata(result.data);
      setIsClicked(false)

    } catch (err) {
      console.log(err)
      setIsClicked(false)

    }

  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaClipboardCheck size={30} className="" title="Presale" />
                DISCOUNT REPORT BRANCH WISE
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
          <div className="md:col-span-2 mt-6">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>

          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={() => {
                  console.log("okk");
                }}
                filterPosition="FilterData"
                numericFilterColumns={[]}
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
