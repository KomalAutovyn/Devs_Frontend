import React, { useEffect, useRef, useState } from "react";
import { useTable, useGlobalFilter, usePagination,useSortBy  } from "react-table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "antd";
import { FaCheck } from "react-icons/fa";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { CgSpinner } from "react-icons/cg";
import useExcelDownload from "@/app/hooks/excel-download";

const MAX_CONTENT_LENGTH = 50; // Set your desired maximum content length

const truncateText = (text) => {
  return text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const DataTable = ({
  check,
  columns,
  data,
  onRowDoubleClick,
  setsellectedrowdata,
  handleapprove,
  handlereject,
  selectValue,
  height,
  texta,
  textr,
  showRejectButton,
  rowSelections,
  setRowSelections,
  // sendDataToParent,
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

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
  } =  useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 30 }, // Adjust page size as needed
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  // const sendData = () => {
  //   const totalNetAmount = selectedRows.reduce((total, { id, rowData }) => {
  //     return total + (rowData ? rowData["Payout_Amt"] : 0);
  //   }, 0);
  //   sendDataToParent(totalNetAmount);
  // };

  useEffect(() => {
    if (!check) {
      setSelectedRows([]);
    }
  }, [check]);

  const toggleRowSelection = (rowId, rowData) => {
    if (selectedRows.some((row) => row.id === rowId)) {
      setSelectedRows(selectedRows.filter((row) => row.id !== rowId));
      setsellectedrowdata(selectedRows.filter((row) => row.id !== rowId));
    } else {
      setSelectedRows([...selectedRows, { id: rowId, rowData }]);
      setsellectedrowdata([...selectedRows, { id: rowId, rowData }]);
    }
  };

  const toggleSelectAll = () => {
    const newSelectedRows = selectAll
      ? []
      : data.map((row) => ({ id: row[selectValue], rowData: row }));
    setSelectedRows(newSelectedRows);
    setsellectedrowdata(newSelectedRows);
    setSelectAll(!selectAll);
  };

  const handleRowClick = (rowId, rowData) => {
    toggleRowSelection(rowId, rowData);
  };

  const { globalFilter } = state;
  const isFilterApplied = !!globalFilter;
  const tableRef = useRef(null);

  const { handleExcelDownload, isLoading } = useExcelDownload();
  const onclickExceldownload = () => {
    const filteredData = page.map((row) => {
      const tranId = row.original.TRAN_ID;
      return {
        ...row.original,
        "Confirmed by A/C":
          rowSelections[tranId] === "1"
            ? "Yes"
            : rowSelections[tranId] === "0"
            ? "No"
            : "",
      };
    });
  
    const exportColumns = [
      ...columns.filter(c => c.accessor !== "ACCOUNT_CONFIRMATION"),
      { Header: "Confirmed by A/C", accessor: "Confirmed by A/C" },
    ];
  
    handleExcelDownload(exportColumns, filteredData);
  };

  const onclickExceldownload2 = () => {
    const allData = data.map((row) => {
      const tranId = row.TRAN_ID;
  
      // Map ACCOUNT_CONFIRMATION to readable Yes/No using rowSelections
      return {
        ...row,
        "Confirmed by A/C":
          rowSelections[tranId] === "1"
            ? "Yes"
            : rowSelections[tranId] === "0"
            ? "No"
            : "",
      };
    });
  
    // Make sure you pass columns with a matching accessor for Excel
    const exportColumns = [
      ...columns.filter(c => c.accessor !== "ACCOUNT_CONFIRMATION"), // remove dropdown column
      { Header: "Confirmed by A/C", accessor: "Confirmed by A/C" },   // add mapped column
    ];
  
    handleExcelDownload(exportColumns, allData);
  };
  
  return (
    <div className="p-1">
      <div className="flex  justify-end ">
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

      <div className="overflow-y-scroll " style={{ height: height }}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto  w-full uppercase text-xs font-bold shadow rounded-lg p-2 "
        >
          <thead
            className="sticky top-0 z-1 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
            style={{ borderRadius: "5px" }}
          >
            <tr>
              {headerGroups.map((headerGroup, headerIndex) => (
                <React.Fragment key={headerIndex}>
                  {headerGroup.headers.map((column) => (
                    <th
                      key={column}
                      {...column.getHeaderProps()}
                      className=" border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap "
                    >
                      <span>{column.render("Header")}</span>
                    </th>
                  ))}
                </React.Fragment>
              ))}
            </tr>
          </thead>

          <tbody
            {...getTableBodyProps()}
            className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"
          >
            {page.map((row) => {
              prepareRow(row);
              const utd = row.values[selectValue];
              const payout_type = row.original.payout_type;
              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className={`hover:bg-grey cursor-pointer ${
                    payout_type === "payout_2"
                      ? "bg-yellow bg-opacity-50"
                      : payout_type === "payout_3"
                      ? "bg-green bg-opacity-50"
                      : ""
                  } ${
                    selectedRows.some((row) => row.id === utd)
                      ? "bg-gray-200"
                      : ""
                  }`}
                  onClick={() => handleRowClick(utd, row.original)}
                  onDoubleClick={() => onRowDoubleClick(row.original)}
                >
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`border  text-left   border-body-color px-2 py-2   text-ellipsis whitespace-nowrap  ${
                        cell.column.align === "right"
                          ? "text-right"
                          : cell.column.align === "center"
                          ? "text-center"
                          : "text-left"
                      }`}
                    >
                     <div title={cell.value} className="text-xs">
                        {cell.column.Cell.name === "defaultRenderer"
                          ? cell.value?.length > 40
                            ? truncateText(cell.value)
                            : cell.value
                          : cell.render("Cell")}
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
