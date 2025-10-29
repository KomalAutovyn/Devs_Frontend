"use client";
import React, { useEffect, useState } from "react";
import Highcharts from "highcharts";
import HC_exporting from "highcharts/modules/exporting";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import DataTable from "@/components/Templates/simpaltable";
import CompairChart from "./compairchart";
import Ainput from "@/components/atoms/Einput";
import { Button } from "@/components/ui/button";
import { FaTools } from "react-icons/fa";

const columns = [
  { Header: "Sr No", accessor: "UTD" },
  {
    Header: "Service Advisor",
    accessor: "SERV_ADV",
  },
  {
    Header: "Customer Name",
    accessor: "CUST_NAME",
  },
  {
    Header: "Registration No",
    accessor: "VEHREGNO",
  },
  {
    Header: "Chassis No",
    accessor: "CHASS_NO",
  },
  {
    Header: "Engine No",
    accessor: "ENG_NO",
  },
];
const columns1 = [
  { Header: "Sr No", accessor: "SrlNo" },
  {
    Header: "Location",
    accessor: "Location",
  },
  {
    Header: "Job Card No",
    accessor: "JobCardNo",
  },
  {
    Header: "JC Date",
    accessor: "JCDateTime",
    Cell: ({ value }) => {
      if (!value) {
        return null;
      }
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        return null;
      }
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${day}-${month}-${year}`;
    },
  },
  {
    Header: "Customer Name",
    accessor: "CustomerName",
  },
  {
    Header: "Registration No",
    accessor: "RegistrationNo",
  },
  {
    Header: "Chassis No",
    accessor: "CHASSIS",
  },
  {
    Header: "Engine No",
    accessor: "ENGINENUM",
  },
];

const Page = () => {
  const user = useCurrentUser();
  const [DeptSal, setDeptSal] = useState([]);
  const [ImportedEntries, setImportedEntries] = useState([]);
  const [Created, setCreated] = useState([]);
  const [SaleData, setSaleData] = useState([]);
  const [PurchaseData, setPurchaseData] = useState([]);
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
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [formData, setFromData] = useState({
    Date: currentDate,
  });
  HC_exporting(Highcharts);
  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const fetchData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/JobcardsTrack`,
        {
          Date: formData.Date,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      let purchaseData = result.data?.ImportData;
      let updatepurchaseData = purchaseData?.map((item) => ({
        total_cost: item.Tot,
        Month_Name: item.Created_At,
      }));
      setPurchaseData(updatepurchaseData);
      let saledata = result.data?.BscData;
      let updatesaledata = saledata.map((item) => ({
        total_cost: item.Tot,
        Month_Name: item.Created_At,
      }));
      setSaleData(updatesaledata);
      setDeptSal(result.data?.Pending);
      setImportedEntries(result.data?.ImportDataDtl);
      setCreated(result.data?.BscDataDtl);
    } catch (error) {
      console.error("Error fetching MonthMaster data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  const handleMobileAttdence = async () => {
    window.location.href = `${process.env.NEXT_PUBLIC_URL}/Service/GlanceExport?compcode=${user?.Comp_Code}&Loc_Code=${user?.branch}`;
  };
  const handleBack = () => {
    history.back();
  };
  return (
    <div>
      <div className="pb-2 shadow-lg ">
        <div className="animate-pulse-2s rounded-t bg-white dark:bg-dark mb-0 px-6 w-full">
          <div className="flex flex-col sm:flex-row items-center justify-between py-1 gap-4">
            <h1 className="flex items-center gap-2 uppercase text-base sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
              <FaTools className="text-gray-700 dark:text-white" />
              Bodyshop Claim Dashboard
            </h1>

            <Button size={"default"} variant={"print"} onClick={handleBack}>
              back
            </Button>
          </div>
        </div>
        <div
          className="grid grid-cols-12 md:grid-cols-12 gap-1  dark:bg-primary dark:bg-opacity-10 pb-4 p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2 col-span-8">
            <Ainput
              title="DATE"
              type="date"
              name="Date"
              value={formData.Date}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-1 col-span-2 mt-4 ml-2">
            <Button variant={"save"} onClick={fetchData}>
              show
            </Button>
          </div>
          <div className="md:col-span-2 col-span-2 mt-4 ml-2">
            <Button variant={"print"} onClick={handleMobileAttdence}>
              Single View Report
            </Button>
          </div>
        </div>
        <div className="rounded shadow-lg bg-white dark:bg-dark mb-0">
          <div className="flex items-center justify-between md:col-span-3">
            <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
              JobCards Tracking
            </h1>
          </div>
        </div>
        <div>
          <div className="grid grid-cols-12 gap-1 mt-1">
            <div className="col-span-12 md:col-span-12">
              <div>
                <div className="mt-0">
                  <CompairChart
                    data1={PurchaseData}
                    data2={SaleData}
                    title={"DMS Import Vs Created Entries"}
                    height={"h-[260px]"}
                  />
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-12">
              <div className="grid grid-cols-12 gap-1">
                <div className="col-span-12">
                  <div className="flex bg-white dark:bg-dark items-center justify-between md:col-span-3">
                    <h1 className="px-6  text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                      Pending Entries (Imported but not Created in Module)
                    </h1>
                  </div>
                  <div className=" mt-0 ">
                    <DataTable
                      columns={columns1}
                      height={"180px"}
                      data={DeptSal}
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-4">
                <div className="md:col-span-6 col-span-12">
                  <div className="flex bg-white dark:bg-dark items-center justify-between md:col-span-3">
                    <h1 className="px-6  text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                      All Imported Entries
                    </h1>
                  </div>
                  <div className=" mt-0 ">
                    <DataTable
                      columns={columns1}
                      height={"180px"}
                      data={ImportedEntries}
                    />
                  </div>
                </div>
                <div className="md:col-span-6 col-span-12">
                  <div className="flex bg-white dark:bg-dark items-center justify-between md:col-span-3">
                    <h1 className="px-6  text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                      All Created Entries
                    </h1>
                  </div>
                  <div className=" mt-0 ">
                    <DataTable
                      columns={columns}
                      height={"180px"}
                      data={Created}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
