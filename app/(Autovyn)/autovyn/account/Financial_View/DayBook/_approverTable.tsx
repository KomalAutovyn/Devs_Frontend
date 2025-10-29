"use client";
import React, {useState,useEffect, useRef, useMemo } from "react";
import { useTable, useGlobalFilter, usePagination } from "react-table";
import { DownloadTableExcel } from "react-export-table-to-excel";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import useExcelDownload from "@/app/hooks/excel-download";
import { CgSpinner } from "react-icons/cg";

const MAX_CONTENT_LENGTH = 50;

const truncateText = (text) => {
  return text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const COLORS = ["#D0F0FD", "#FFF5C2"]; // Sky Blue, Light Red, Light Yellow

const DataTable = ({ columns, data, onRowDoubleClick, title }) => {
   const [currentData, setCurrentData] = useState(data);
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    nextPage,
    previousPage,
    canNextPage,
    canPreviousPage,
    pageOptions,
    state,
    setGlobalFilter,
  } = useTable(
    {
      columns,
     
       data: currentData, 
      initialState: { pageIndex: 0, pageSize: 30 },
    },
    useGlobalFilter,
    usePagination
  );

  const tableRef = useRef(null);
  const { globalFilter, pageIndex } = state;
  const { handleExcelDownload, isLoading } = useExcelDownload();

  const [dataStack, setDataStack] = useState([data]); // ✅ store history
 

  // keep top-level data in sync
  useEffect(() => {
    setDataStack([data]);
    setCurrentData(data);
  }, [data]);

  const onclickExceldownload = () => {
    const filteredData = page.map((row) => row.original);
    handleExcelDownload(columns, filteredData);
  };

 const handleRowDoubleClick = async (row) => {
  // call parent fetch, it should return the new transactions
  const newData = await onRowDoubleClick(row);

  if (newData && Array.isArray(newData)) {
    setDataStack((prev) => [...prev, newData]);
    setCurrentData(newData);
  }
};

 const handleBack = () => {
  if (dataStack.length > 1) {
    const newStack = [...dataStack];
    newStack.pop();
    setDataStack(newStack);
    setCurrentData(newStack[newStack.length - 1]);
  }
};


  // ✅ Preserve your color logic
  const colorMap = useMemo(() => {
    const map = {};
    let colorIndex = 0;
    let lastAcntId = null;

    currentData.forEach((row) => {
      const acntId = row.acnt_id;
      if (acntId !== lastAcntId) {
        colorIndex = (colorIndex + 1) % COLORS.length;
        lastAcntId = acntId;
      }
      map[acntId] = COLORS[colorIndex];
    });

    return map;
  }, [currentData]);

  return (
    <div className="p-1">
      <div className="rounded-t dark:bg-opacity-10 px-6 ">
        <div className="flex items-center ">
          <SmallTitle text={title} />
          <div className="flex gap-2">
            {/* ✅ Back Button (only show if stack > 1) */}
            {dataStack.length > 1 && (
              <Button size="sm" variant="outline" onClick={handleBack}>
                ←
              </Button>
            )}

            {/* ✅ Excel Export Button */}
            <Button
              className="hidden md:block w-[126px]"
              onClick={onclickExceldownload}
              size={"sm"}
              variant={"print"}
              disabled={isLoading}
            >
              {isLoading ? (
                <CgSpinner className="animate-spin text-xl mx-auto text-white" />
              ) : (
                "Export to Excel"
              )}
            </Button>

            {/* ✅ Search Input */}
            <input
              className="border-0 px-1.5 text-black dark:text-white py-1.5 dark:bg-input w-2/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
              type="text"
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search..."
            />
          </div>
        </div>
      </div>

      <div className="overflow-y-scroll h-[350px] no-visible-scrollbar mt-2">
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2 "
        >
          <thead className="sticky top-0 z-5 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white">
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr key={headerIndex} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    key={column.id}
                    {...column.getHeaderProps()}
                    className="border text-xs text-left px-2 py-3 whitespace-nowrap"
                  >
                    {column.render("Header")}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody
            {...getTableBodyProps()}
            className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10 text-black dark:text-white"
          >
            {page.map((row) => {
              prepareRow(row);
              const acntId = row.original.acnt_id;
              const rowColor = colorMap[acntId];
              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className="hover:bg-grey cursor-pointer"
                  onDoubleClick={() => handleRowDoubleClick(row.original)}
                  style={{ backgroundColor: rowColor, color: "#1A1A1A" }}
                >
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`border px-2 py-2 whitespace-nowrap ${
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

      {/* ✅ Pagination Controls */}
      <div className="flex justify-between items-center mt-2">
        <button
          onClick={() => previousPage()}
          disabled={!canPreviousPage}
          className="px-3 py-1 bg-[#3b82f6] text-white rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span>
          Page <strong>{pageIndex + 1} of {pageOptions.length}</strong> ({currentData.length} items)
        </span>
        <button
          onClick={() => nextPage()}
          disabled={!canNextPage}
          className="px-3 py-1 bg-[#3b82f6] text-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};


export default DataTable;
