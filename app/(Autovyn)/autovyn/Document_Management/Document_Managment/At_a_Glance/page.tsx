"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import FileViewer from "@/components/atoms/FileviewerBank";
import { MdAccountCircle } from "react-icons/md";
import { FaFolderOpen } from "react-icons/fa";

const Bookingdetails = () => {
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
  const columns1 = [
    { Header: "Sr No", accessor: "Utd" },
    { Header: "Doc Reference", accessor: "DocTypeName" },
    { Header: "Reference Id", accessor: "RefId" },
    { Header: "Keyword", accessor: "Keywords" },
    { Header: "Uploaded By", accessor: "UploadedByName" },
    {
      Header: "Created At",
      accessor: "CreatedAt",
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
      Header: "File",
      Cell: ({ row }) => {
        const { SMBPath } = row.original; // Access SMBPath directly from the row data
        return SMBPath ? (
          <div className="">
            <FileViewer
              fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${SMBPath}`}
            />
          </div>
        ) : null; // Don't render anything if SMBPath is missing
      },
    },
  ];

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getCurrentDate(1),
    DATE_TO: getCurrentDate(),
    branch: "",
  });

  const [tabledata, setTabledata] = useState([]);
  const [status, setStatus] = useState("1");
  const [filter, setFilter] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const IssueOption = [
    { label: "Pending", value: "1" },
    { label: "Update", value: "2" },
  ];

  const user = useCurrentUser();

  useEffect(() => {
    OutServiceView();
  }, []);

  const OutServiceView = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DocManage/DocmentView`,
        {
          EmpCode: user?.EMPCODE,
          DateFrom: dates.DATE_FROM,
          DateTo: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsClicked(false);
      console.log(result.data, "result.data?.Result");
      setTabledata(result.data.Result);
    } catch (error) {
      setIsClicked(false);
      console.error("Error occurred while making the get request:", error);
    }
  };

  const router = useRouter();
  const onRowDoubleClick = async (row) => {
    console.log(row, "komalnuwal");
  };

  const [Count, setCount] = useState(0);

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2">
                <FaFolderOpen
                  size={34}
                  className="mt-1 dark:text-white"
                />
                <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  At a Glance
                </div>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10  rounded-lg p-2"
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
          {/* <div className="md:col-span-2">
            <SelectSearch
              title={"status"}
              options={IssueOption}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div> */}
          <div className="md:col-span-2 mt-6">
            <Button variant={"save"} onClick={OutServiceView}>
              show
            </Button>
          </div>

          <div className="md:col-span-6"></div>
          <div className="font-bold  text-sm mt-3 flex">
            <p className="text-exit">TOTAL ROWS </p> : {Count}
          </div>
          <div className="md:col-span-12 -mt-7">
            <DataTable
              height={"550px"}
              columns={columns1}
              data={tabledata}
              onRowDoubleClick={onRowDoubleClick}
              filterPosition="FilterData"
              onRowCountChange={setCount}
            />
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
