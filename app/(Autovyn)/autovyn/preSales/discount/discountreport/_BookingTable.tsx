"use client";
import React, { useRef } from "react";
import { useTable, useGlobalFilter, usePagination, useSortBy } from "react-table";
import { DownloadTableExcel } from "react-export-table-to-excel";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import useExcelDownload from "@/app/hooks/excel-download";
import { CgSpinner } from "react-icons/cg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSort, faSortUp, faSortDown } from "@fortawesome/free-solid-svg-icons";
const MAX_CONTENT_LENGTH = 50; // Set your desired maximum content length

const truncateText = (text) => {
  return text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};
const getStatusStyles = (status1, status2, isgd, final, isReapproval) => {
  console.log(final, "final approval")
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
    previousPage,
    canPreviousPage,
    nextPage,
    canNextPage,
    pageOptions,
    setGlobalFilter,
    state: { pageIndex },
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 30 }, // Adjust page size as needed
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );
  const tableRef = useRef(null);
  const { globalFilter } = state;
  const isFilterApplied = !!globalFilter;

  const { handleExcelDownload, isLoading } = useExcelDownload();
  const onclickExceldownload = () => {
    const filteredData = page.map((row) => {
      return row.original
    })
    handleExcelDownload(columns, filteredData);
  }

  const onclickExceldownload2 = () => {
    handleExcelDownload(columns, data);
  }
  return (
    <div className="p-1">
     <div className="flex gap-2 mb-2 justify-end">

<div className="flex gap-2 mt-0">
      {!isFilterApplied ? (<>
        <Button className="hidden md:block w-[126px]" onClick={onclickExceldownload2} size={'sm'} variant={"print"}
          disabled={isLoading} loading={isLoading}
        >
          Export to Excel
        </Button>
      </>) : (<Button className="hidden md:block w-[126px]" onClick={onclickExceldownload} size={'sm'} variant={"print"}
        disabled={isLoading} loading={isLoading}
      >
        Export to Excel
      </Button>)}

      <input
        className="border-0 px-1.5 w-52   ring-2 text-black dark:text-white py-1.5 dark:bg-input rounded text-sm shadow-xl focus:outline-none focus:ring ease-linear transition-all duration-150"
        type="text"
        value={globalFilter || ""}
        onChange={(e) => setGlobalFilter(e.target.value)}
        placeholder="Search..."
      />
    </div>

</div>
      <div className="flex mt-1 mb-1 rounded-xl justify-end "></div>

      <div className={`overflow-y-scroll h-[400px] no-visible-scrollbar`}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto  w-full uppercase text-xs font-bold shadow rounded-lg p-2 "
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
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    className=" border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap "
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
                  onDoubleClick={() => onRowDoubleClick(row.original)}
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
                       <div title={cell.value} className="text-xs">
                        {cell.value?.length > 40 ? (
                          truncateText(cell.value)
                        ) : (cell.render("Cell"))}
                      </div>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => previousPage()}
          disabled={!canPreviousPage}
          className="px-4 py-2 bg-[#3b82f6] text-white rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span>
          Page{" "}
          <strong>
            {pageIndex + 1} of {pageOptions.length}
          </strong>
          {" "}({data.length} items)
        </span>

        <button
          onClick={() => nextPage()}
          disabled={!canNextPage}
          className="px-4 py-2 bg-[#3b82f6] text-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

    </div>
  );
};

export default DataTable;
