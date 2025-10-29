"use client";

import React, { useState, useEffect } from "react";
import PaginatedTable from "@/components/Templates/PaginatedTable";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import DatePicker from "react-datepicker";
import Ainput from "@/components/atoms/Input";
import { CgSpinner } from "react-icons/cg";
import { Button } from "@/components/ui/button";
import { GrUserAdmin } from "react-icons/gr";

// Define your columns
const columns = [
  { Header: "Mobile No", accessor: "ToFromPhoneNo" },
  { Header: "Message", accessor: "MsgText" },
  {
    Header: "Sent Time",
    accessor: "SentOrFailTime",
    Cell: ({ value }) => formatDate(value),
  },
  { Header: "Status", accessor: "MsgStatus" },
  {
    Header: "Delivered Time",
    accessor: "DeliveredTime",
    Cell: ({ value }) => formatDate(value),
  },
  {
    Header: "Read Time",
    accessor: "ReadTime",
    Cell: ({ value }) => formatDate(value),
  },
];

// Sample data format function
const formatDate = (dateString) => {
  if (!dateString) return null;
  const date = new Date(dateString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // Convert to 12-hour format and handle midnight (0 -> 12)
  const formattedHours = String(hours).padStart(2, "0");

  return `${day}/${month}/${year} ${formattedHours}:${minutes} ${ampm}`;
};

const EmployeePage = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [DATE_FROM, setDATE_FROM] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [DATE_TO, setDATE_TO] = useState(new Date().toISOString().slice(0, 10));
  const user = useCurrentUser();
  const showapi = async () => {
    setIsLoading(true);
    try {
      if (DATE_FROM && DATE_TO) {
      } else {
        return;
      }
      setData([]);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/MessageHistory`,
        {
          Loc_code: user?.branch,
          DATE_FROM: DATE_FROM,
          DATE_TO: DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setData(result.data.data);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    showapi();
  }, []);
  async function onRowDoubleClick(row, index) {
    console.log(row);
  }
  return (
    <div className="grid grid-cols-12">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <GrUserAdmin size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="WhatsApp Messages View" />
            </div>
            <div className="flex">
              <Button
                variant="print"
                onClick={() => window.history.back()}
                className="flex items-center gap-1"
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="flex gap-2 p-2 flex-wrap">
          <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={DATE_FROM}
              handleInputChange={(name, value) => {
                setDATE_FROM(value);
              }}
            />
          </div>

          <div className="md:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={DATE_TO}
              handleInputChange={(name, value) => {
                setDATE_TO(value);
              }}
            />
          </div>
          <div className="flex items-end">
            <Button
              className=" w-[126px] h-9"
              onClick={showapi}
              size={"sm"}
              variant={"save"}
              disabled={isLoading}
            >
              {isLoading ? (
                <CgSpinner className="animate-spin text-xl mx-auto text-white" /> // Spinner icon
              ) : (
                "Show"
              )}
            </Button>
          </div>
        </div>
      </div>
      <div className="col-span-12 mt-2 p-2 rounded bg-white items-center shadow dark:bg-primary dark:bg-opacity-10">
        <div>
          <PaginatedTable
            onRowDoubleClick={onRowDoubleClick}
            columns={columns}
            data={data}
          />
        </div>
      </div>
    </div>
  );
};

export default EmployeePage;
