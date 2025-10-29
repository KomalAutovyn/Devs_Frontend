"use client";
import React, { useRef } from "react";
import {
  useTable,
  useGlobalFilter,
  usePagination,
  useSortBy,
} from "react-table";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSort, faSortUp, faSortDown } from "@fortawesome/free-solid-svg-icons";
import { CgSpinner } from "react-icons/cg";
import useExcelDownload from "@/app/hooks/excel-download";

const MAX_CONTENT_LENGTH = 40;

const truncateText = (text) => {
  return text?.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const DataTable = ({ columns, data, onRowDoubleClick, title }) => {
  const tableRef = useRef(null);
  const { handleExcelDownload, isLoading } = useExcelDownload();

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    rows,
    state,
    setGlobalFilter,
  } = useTable(
    { columns, data, initialState: { pageSize: data?.length || 100000 } },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const { globalFilter } = state;

  const onClickExcelDownload = () => {
    const filteredData = rows.map((row) => row.original);
    handleExcelDownload(columns, filteredData);
  };

  return (
    <div className="p-0">
      {/* Top bar with title, excel & search (same as old design) */}
      <div className="h-12 px-4 mt-2">
        <div className="flex items-center gap-2">
          <SmallTitle text={title} />
          <div className="flex gap-2 mt-0">
            <Button
              className="hidden md:block w-[126px]"
              onClick={onClickExcelDownload}
              size="sm"
              variant="print"
              disabled={isLoading}
            >
              {isLoading ? (
                <CgSpinner className="animate-spin text-xl mx-auto text-white" />
              ) : (
                "Export to Excel"
              )}
            </Button>
            <input
              className="border border-black px-1.5 w-52 text-black dark:text-white py-1.5 dark:bg-input rounded text-sm shadow-xl focus:outline-none focus:ring ease-linear transition-all duration-150"
              type="text"
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search..."
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-y-scroll h-[600px] no-visible-scrollbar">
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto w-full shadow rounded-lg p-2 uppercase text-xs font-bold"
        >
          {/* Header */}
          <thead className="sticky top-0 z-1 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white">
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr
                key={headerIndex}
                className="border-b border-body-color"
                {...headerGroup.getHeaderGroupProps()}
              >
                {headerGroup.headers.map((column) => (
                  <th
                    key={column.id}
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    className="border text-xs text-left px-2 py-2 text-ellipsis whitespace-nowrap"
                  >
                    <span>{column.render("Header")}</span>
                    <span className="ml-1">
                      {column.isSorted ? (
                        column.isSortedDesc ? (
                          <FontAwesomeIcon icon={faSortDown} />
                        ) : (
                          <FontAwesomeIcon icon={faSortUp} />
                        )
                      ) : (
                        <FontAwesomeIcon icon={faSort} />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          {/* Body */}
          <tbody
            {...getTableBodyProps()}
            className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10 rounded-lg text-black dark:text-white"
          >
            {rows.map((row) => {
              prepareRow(row);
              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className="cursor-pointer hover:bg-[#8190a8] dark:hover:bg-[#9CA3AF]"
                  onDoubleClick={() => onRowDoubleClick(row.original)}
                >
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`border px-2 py-1 whitespace-nowrap ${
                        cell.column.align === "right"
                          ? "text-right"
                          : cell.column.align === "center"
                          ? "text-center"
                          : "text-left"
                      }`}
                    >
                      <div title={cell.value} className="text-xs">
                        {typeof cell.value === "string" &&
                        cell.value.length > 40
                          ? truncateText(cell.value)
                          : cell.render("Cell")}
                      </div>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>

        {rows.length === 0 && (
          <div className="w-full text-center py-4 text-gray-500 dark:text-gray-400">
            No data available
          </div>
        )}
      </div>
    </div>
  );
};


export default DataTable;
