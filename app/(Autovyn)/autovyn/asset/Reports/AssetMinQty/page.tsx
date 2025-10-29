"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "../_reportsection";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { AiOutlineAudit } from "react-icons/ai";

const columns1 = [
  {
    Header: "Id",
    accessor: "asset_ID",
    width: 10,
  },
  {
    Header: "Asset Serial No",
    accessor: "Serial_No",
    width: 10,
  },
  {
    Header: "Asset Name",
    accessor: "Asset_Name",
    width: 10,
  },
  {
    Header: "Category",
    accessor: "Category_Name",
    width: 10,
  },
  {
    Header: "SubCategory",
    accessor: "SubCategory_Name",
    width: 10,
  },
  {
    Header: "Manufacturer",
    accessor: "Manufacturer",
    width: 10,
  },
  {
    Header: "Model",
    accessor: "Model",
    width: 10,
  },
  {
    Header: "Description",
    accessor: "Description",
    width: 10,
  },
  {
    Header: "Depreciation Method",
    accessor: "Depreciation_Method",
    width: 10,
  },
  {
    Header: "Location",
    accessor: "Source_Location",
    width: 10,
  },
  {
    Header: "Available Quantity",
    accessor: "Available",
    width: 10,
  },
  {
    Header: "Minimum Quantity",
    accessor: "min_qty",
    width: 10,
  },
  

];

const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);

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
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });
  const [tabledata, setTabledata] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/LimetedAssetReport`,
        {
          loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      setTabledata(result.data);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  useEffect(()=>{
    data()
  },[])

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <AiOutlineAudit
                  size={22}
                  className="text-gray-700 dark:text-gray-300"
                />
                LIMITED ASSETS REPORT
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
          

          <div className="md:col-span-3"></div>
          <div className="md:col-span-12 ">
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
