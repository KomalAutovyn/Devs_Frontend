import { faSort, faSortDown, faSortUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useMemo, useRef, useState } from "react";
import {
  useTable, usePagination,
  useGlobalFilter,
  useSortBy,
} from "react-table";
import 'tailwindcss/tailwind.css';
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
const MAX_CONTENT_LENGTH = 40; // Set your desired maximum content length
import useExcelDownload from "@/app/hooks/excel-download";
import FileViewer from "@/components/atoms/FileviewerBank";

const truncateText = (text) => {
  return text?.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const PaginatedTable = ({ columns, data, onRowDoubleClick, title }) => {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    nextPage,
    previousPage,
    state,
    canNextPage,
    canPreviousPage,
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
  const [higlightIndex, sethiglightIndex] = useState(-1);
  const onclickExceldownload = () => {
    const filteredData = page.map((row) => {
      return row.original
    })
    handleExcelDownload(columns, filteredData);
  }
  const onclickExceldownload2 = () => {
    handleExcelDownload(columns, data);
  }
  const { handleExcelDownload, isLoading } = useExcelDownload();
  return (
    <div className="p-0">
      <div className=" h-12 px-4 mt-2">
        <div className="flex items-center gap-2">
          <SmallTitle text={title} />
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
      </div>
      <div className={`overflow-y-scroll h-[425px] no-visible-scrollbar`}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto  w-full uppercase text-xs font-bold shadow rounded-lg p-2 "
        >
          <thead
            className="sticky top-0 z-1 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
            style={{ borderRadius: "5px" }}
          >
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr
                key={headerIndex}
                className="border-b border-body-color"
                {...headerGroup.getHeaderGroupProps()}
              >
                {headerGroup.headers.map((column) => (
                  <th
                    key={column}
                    {...column?.getHeaderProps(column.getSortByToggleProps())}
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
              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className="hover:bg-grey cursor-pointer"
                  onDoubleClick={() => onRowDoubleClick(row.original)}
                  onClick={() => {
                    if (higlightIndex == row.index) {
                      sethiglightIndex(-1)
                    } else {
                      sethiglightIndex(row.index)
                    }
                  }}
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
                        }
                        ${row.index == higlightIndex
                          ? "bg-[#bfdbfe] dark:bg-[#5f679f]"
                          : "hover:bg-grey"
                        }`}
                    >
                      <div title={cell.value} className="text-xs">
                        <FileViewer fileLink={cell.value} celldata={cell.value?.length > 40 ? (
                          truncateText(cell.value)
                        ) : (cell.render("Cell"))} />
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

export default PaginatedTable;
