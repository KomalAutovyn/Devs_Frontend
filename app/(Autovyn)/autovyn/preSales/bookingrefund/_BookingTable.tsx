"use client";
import React, { useRef, useState } from "react";
import { useTable, useGlobalFilter, usePagination } from "react-table";
import { DownloadTableExcel } from "react-export-table-to-excel";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import * as XLSX from 'xlsx';
import { CgSpinner } from "react-icons/cg";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import useExcelDownload from "@/app/hooks/excel-download";
const MAX_CONTENT_LENGTH = 50; // Set your desired maximum content length

const truncateText = (text) => {
  return text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};
const getStatusStyles = (status1, status2, isgd, final, isReapproval) => {
  if (isReapproval) return { backgroundColor: "rgb(0, 0, 255)", color: "white" };
  if ((status1 == null || status2 == null) && isgd === "Yes" && final == null) {
    return { backgroundColor: "rgb(255, 255, 200)", color: "black" }; // Light yellow
  } else if (final == 1) {
    return { backgroundColor: "rgb(200, 255, 200)", color: "black" }; // Light green 
  } else if (final == 0) {
    return { backgroundColor: "rgb(255, 200, 200)", color: "black" }; // Light red
  }
  return {}; // Default styles if no condition matches
};
const DataTable = ({ columns, data, onRowDoubleClick, title }) => {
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
  const tableRef = useRef(null);
  const { globalFilter } = state;

  const { handleExcelDownload, isLoading } = useExcelDownload();

  const onclickExceldownload = () => {
    const filteredData = page.map((row) => {
      return row.original
    })
    handleExcelDownload(columns, filteredData);
  }


  return (
    <div className="p-1">
      <div className="rounded-t dark:bg-opacity-10 px-6 ">
        <div className="flex items-center ">
          <SmallTitle text={title} />
          <div className="flex gap-2">
            {/* <DownloadTableExcel
              filename="data_export"
              sheet="Sheet1"
              currentTableRef={tableRef.current}
            >
              <Button className="hidden md:block" variant={"print"}>
                Export to Excel
              </Button>
            </DownloadTableExcel> */}
            <Button className="hidden md:block w-[126px]" onClick={onclickExceldownload} size={'sm'} variant={"print"}
              disabled={isLoading}
            >
              {isLoading ? (
                <CgSpinner className="animate-spin text-xl mx-auto text-white" /> // Spinner icon
              ) : (
                'Export to Excel'
              )}
            </Button>
            <input
              className="border-0 px-1.5 w-52 text-black dark:text-white py-1.5 dark:bg-input w-1/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
              type="text"
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search..."
            />
          </div>
        </div>
      </div>
      <div className="flex mt-1 mb-1 rounded-xl justify-end "></div>

      <div className={`overflow-y-scroll h-[400px] no-visible-scrollbar`}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto  w-full  text-xs font-bold shadow rounded-lg p-2 "
        >
          <thead
            className=" sticky top-0 z-5 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
            style={{ borderRadius: "5px" }}
          >
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr key={headerIndex} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    key={column}
                    {...column.getHeaderProps()}
                    className=" border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap "
                  >
                    <span>{column.render("Header")}</span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody
            {...getTableBodyProps()}
            className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg text-black dark:text-white"
          >
            {page.map((row) => {
              prepareRow(row);
              const { status1, status2, isgd, final, isReapproval } = row.original; // Assuming status1 and status2 are part of the row data
              const { backgroundColor, color } = getStatusStyles(
                status1,
                status2,
                isgd,
                final,
                isReapproval
              );
              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className="hover:bg-grey cursor-pointer"
                  onDoubleClick={() => onRowDoubleClick(row.original, row.index)}
                  style={{ backgroundColor, color }} // Apply background and text color
                >
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`border  text-left px-2 border-body-color  py-2 text-ellipsis whitespace-nowrap  ${cell.column.align === "right"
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

export default DataTable;



