"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaTools, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";
import SelectSearch from "@/components/atoms/Select";

const columns1 = [
  { Header: "Sr No.", accessor: "UTD" },
  { Header: "CUSTOMER NAME", accessor: "CUSTOMER_NAME" },
  {
    Header: "date",
    accessor: "Created_Date",
  },
  {
    Header: "Time",
    accessor: "Created_Time",
  },
  { Header: "Mobile No", accessor: "Mobile_No" },
  { Header: "Sent By", accessor: "Created_by" },
];

const Team1 = () => {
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
  const [fromData, setFromData] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const user = useCurrentUser();
  const Tabledata = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/WaHstReport`,
        {
          LOC_CODE: user?.branch,
          DATE_FROM: fromData?.DATE_FROM,
          DATE_TO: fromData?.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result, "tabledata");
      setIsLoading(false);
      setTabledata(result.data?.Data || []);
    } catch (error) {
      console.error("Error occurred:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    Tabledata();
  }, []);

  const handleBack = () => {
    history.back();
  };
  const ondoubleclick = (row: any) => {
    console.log(row);
  };
  return (
    <div>
      <div className="shadow-signUp pb-2">
        <div className="md:col-span-12 gap-2 ">
          
<div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                {" "}
                <FaTools size={34} className="" title="Payroll" />
                <div className="ml-4">What's App History</div>
              </div>
              <div className="flex">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1  dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="col-span-12 md:col-span-3 ">
            <Ainput
              type="date"
              title="From"
              name="DATE_FROM"
              value={fromData.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="col-span-12 md:col-span-3 ">
            <Ainput
              type="date"
              title="Upto"
              name="DATE_TO"
              value={fromData.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2 mt-6">
            <Button variant={"save"} onClick={Tabledata}>
              show
            </Button>
          </div>
          <div className="md:col-span-3"></div>
        </div>
        <div className="md:col-span-12">
          <DataTable
            columns={columns1}
            data={tabledata}
            onRowDoubleClick={ondoubleclick}
            filterPosition="FilterData"
             numericFilterColumns={[]}
          />
        </div>
        <HashloaderComponent isLoading={isLoading} />

      </div>
    </div>
  );
};

export default Team1;
