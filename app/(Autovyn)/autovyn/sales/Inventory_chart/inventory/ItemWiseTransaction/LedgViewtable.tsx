"use client";
import React, { useRef, useState, useEffect } from "react";
import { useTable, useGlobalFilter, usePagination } from "react-table";
import SmallTitle from "@/components/atoms/smallTitle";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "../Context/FormDataContext";
import Einput from "@/components/atoms/Einput";
import { EButton } from "@/components/atoms/Ebutton";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Button } from "@/components/ui/button";

const MAX_CONTENT_LENGTH = 50; // Set your desired maximum content length

const truncateText = (text) => {
  return text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const formatDate = (date) => {
  const pad = (n) => (n < 10 ? "0" + n : n);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}`;
};

// Get default financial year range
const getFinancialYearRange = () => {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1; // Jan=1, Feb=2, ...
  let startDate, endDate;

  if (currentMonth >= 4) {
    // FY starts this April
    startDate = new Date(currentYear, 3, 1); // April 1
    endDate = new Date(currentYear + 1, 2, 31); // March 31 next year
  } else {
    // FY started last April
    startDate = new Date(currentYear - 1, 3, 1);
    endDate = new Date(currentYear, 2, 31);
  }

  return {
    DateFrom: formatDate(startDate),
    DateTo: formatDate(endDate),
  };
};

const LedgViewTable = ({ columns, initialData, onRowDoubleClick, title }) => {
  const [data, setData] = useState(initialData);
  const [searchQuery, setSearchQuery] = useState("");
  const [DateFrom, setDateFrom] = useState("");
  const [DateTo, setDateTo] = useState("");
  const user = useCurrentUser();
  const tableRef = useRef(null);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    state,
    setGlobalFilter,
  } = useTable(
    { columns, data, initialState: { pageSize: data?.length || 100000 } },
    useGlobalFilter,
    usePagination
  );

  const { globalFilter } = state;

  const fetchData = async () => {
    console.log({
      searchText: searchQuery,
      Loc_Code: user.branch,
    });
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/ItemWiseTransaction`,
        {
          searchText: searchQuery,
          Loc_Code: user?.branch,
          DateFrom: formdata?.DateFrom,
          DateTo: formdata?.DateTo,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response);
      setData(response.data.Data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    if (user?.Comp_Code) {
      fetchData();
    }
  }, [searchQuery]);

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    // console.log(value)
    setSearchQuery(value);
    setGlobalFilter(value);
    // console.log(searchQuery,'kjhgf')
    // console.log(globalFilter)
  };
  const [formdata, setFormdata] = useState({
    ...getFinancialYearRange(),
    Loc_Code: user?.branch,
  });
  const handleInputForm = (name, value) => {
    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMobileAttdence = async () => {
    window.location.href = `${process.env.NEXT_PUBLIC_URL
      }/Inventory/InventoryItemWiseOpeningExport?compcode=${user?.Comp_Code}&Loc_Code=${user?.branch}&DateFrom=${formdata?.DateFrom}&DateTo=${formdata?.DateTo}`;
  };


  return (
    <div className="">
      <div className="rounded-t dark:bg-opacity-10">
        <div className="flex gap-2">
          <div className="col-span-12 md:col-span-6 lg:col-span-6">
            <label className="flex text-xs font-bold mt-1 mb-1">
              Date From
            </label>
            <DatePicker
              selected={formdata?.DateFrom || ""}
              onChange={(selectedDate) => {
                if (selectedDate) {
                  const pad = (n) => (n < 10 ? "0" + n : n);
                  const formatted = `${selectedDate.getFullYear()}-${pad(
                    selectedDate.getMonth() + 1
                  )}-${pad(selectedDate.getDate())}`; // Only date, no time
                  handleInputForm("DateFrom", formatted); // Save only date
                }
              }}
              dateFormat="dd/MM/yyyy"
              wrapperClassName="w-full"
              className="h-9 w-full z-40 rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-6">
            <label className="flex text-xs font-bold mt-1 mb-1">Date To</label>
            <DatePicker
              selected={formdata?.DateTo || ""}
              onChange={(selectedDate) => {
                if (selectedDate) {
                  const pad = (n) => (n < 10 ? "0" + n : n);
                  const formatted = `${selectedDate.getFullYear()}-${pad(
                    selectedDate.getMonth() + 1
                  )}-${pad(selectedDate.getDate())}`; // Only date, no time
                  handleInputForm("DateTo", formatted); // Save only date
                }
              }}
              dateFormat="dd/MM/yyyy"
              wrapperClassName="w-full"
              className="h-9 w-full z-40 rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-6">
            <Button
              className="lg:mt-6 md:mt-5 sm:mt-5 mt-1 ml-1 mr-1 hover:cursor-pointer"
              variant={"save"}
              onClick={fetchData}
            >
              Show
            </Button>{" "}
          </div>
        </div>
        <div className="flex items-center">
          <SmallTitle text={title} />
            <div className="flex gap-2 pr-2">
              <Button className="ml-1 text-sm" variant={"print"} onClick={handleMobileAttdence}>
                EXCEL EXPORT
              </Button>
            </div>
          <div className="flex gap-2">
            <input
              className="border-0 px-1.5 w-52 dark:text-white py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
              type="text"
              value={searchQuery}
              onChange={handleSearchInputChange}
              placeholder="Search..."
            />
          </div>
        </div>
      </div>
      <div className="flex mt-1 mb-1 rounded-xl justify-end"></div>
      <div className={`overflow-y-scroll h-[500px]`}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2"
        >
          <thead
            className="sticky top-0  border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white "
            style={{ borderRadius: "5px" }}
          >
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr key={headerIndex} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    key={column.id}
                    {...column.getHeaderProps()}
                    className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap"
                  >
                    <span>{column.render("Header")}</span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody
            {...getTableBodyProps()}
            className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10 rounded-lg"
          >
            {page.map((row) => {
              prepareRow(row);
              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className="hover:bg-grey cursor-pointer"
                  onDoubleClick={() => onRowDoubleClick(row.original)}
                >
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ${
                        cell.column.align === "right"
                          ? "text-right"
                          : cell.column.align === "center"
                          ? "text-center"
                          : "text-left"
                      }`}
                    >
                      <div title={cell.render("Cell")} className="text-xs">
                        {truncateText(cell.render("Cell"))}
                      </div>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LedgViewTable;
