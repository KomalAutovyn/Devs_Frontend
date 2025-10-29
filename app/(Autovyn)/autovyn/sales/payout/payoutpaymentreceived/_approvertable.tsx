import React, { useRef } from "react";
import { useTable, useGlobalFilter, usePagination ,useSortBy} from "react-table";
import { Button } from "@/components/ui/button";
import { CgSpinner } from "react-icons/cg";
import useExcelDownload from "@/app/hooks/excel-download";

const MAX_CONTENT_LENGTH = 50;
const truncateText = (text) =>
  text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;

const DataTable = ({
  columns,
  data,
  onRowDoubleClick,
  height,
  showRejectButton,
  handleapprove,
  handlereject,
  texta,
}) => {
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

  const { globalFilter } = state;
  const isFilterApplied = !!globalFilter;
  const tableRef = useRef(null);

  const { handleExcelDownload, isLoading } = useExcelDownload();
  const onclickExceldownload = () => {
    const filteredData = page.map((row) => row.original);
    handleExcelDownload(columns, filteredData);
  };


  const onclickExceldownload2 = () => {
    handleExcelDownload(columns, data);
  }
  return (
    <div className="p-1">
      {/* Toolbar */}
      <div className="flex justify-end">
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

      {/* Table */}
      <div className="overflow-y-scroll" style={{ height }}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2"
        >
          <thead className="sticky top-0 z-1  border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white">
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr {...headerGroup.getHeaderGroupProps()} key={headerIndex}>
                {headerGroup.headers.map((column) => (
                  <th
                    key={column.id}
                    {...column.getHeaderProps()}
                    className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap"
                  >
                    {column.render("Header")}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody
            {...getTableBodyProps()}
            className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10"
          >
            {page.map((row) => {
              prepareRow(row);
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
                  }`}
                  onDoubleClick={() => onRowDoubleClick(row.original)}
                >
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`border border-body-color px-2 py-2 text-xs text-ellipsis whitespace-nowrap ${
                        cell.column.align === "right"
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

      {/* Footer Actions */}
      <div className="p-2 flex gap-2">
        {texta && (
          <Button variant={"update"} onClick={handleapprove}>
            {texta}
          </Button>
        )}
        {showRejectButton && (
          <Button variant={"print"} onClick={handlereject}>
            Reject
          </Button>
        )}
      </div>
    </div>
  );
};

export default DataTable;
