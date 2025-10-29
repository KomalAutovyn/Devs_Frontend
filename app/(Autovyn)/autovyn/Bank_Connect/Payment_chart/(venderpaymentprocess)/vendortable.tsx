import React, { useRef, useState } from "react";
import { useTable, useGlobalFilter, usePagination } from "react-table";
import { DownloadTableExcel } from "react-export-table-to-excel";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";

const MAX_CONTENT_LENGTH = 20; // Set your desired maximum content length
const truncateText = (text) => {
  if (text && text.length > MAX_CONTENT_LENGTH) {
    return text.substring(0, MAX_CONTENT_LENGTH) + "...";
  } else {
    return text;
  }
};

const DataTable = ({ columns, data, onRowDoubleClick, title, handlecheque, onRowClick }) => {
  const [selectedRow, setSelectedRow] = useState(null);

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

  return (
    <div className="p-1">
      <div className="rounded-t dark:bg-opacity-10 px-6 ">
        <div className="flex items-center ">
          <SmallTitle text={title} />
          <div className="flex gap-2">
            <Button className="" variant={"update"} onClick={handlecheque}>
              cheque
            </Button>
            <DownloadTableExcel
              filename="data_export"
              sheet="Sheet1"
              currentTableRef={tableRef.current}
            >
              <Button className="hidden md:block" variant={"print"}>
                Export to Excel
              </Button>
            </DownloadTableExcel>
            <input
              className="border-0 px-1.5 w-52 dark:text-white py-1.5 dark:bg-input w-1/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
              type="text"
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search..."
            />
          </div>
        </div>
      </div>
      <div className="flex mt-1 mb-1 rounded-xl justify-end "></div>

      <div className={`overflow-y-scroll h-[400px]`}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto  w-full uppercase text-xs font-bold shadow rounded-lg p-2 "
        >
          <thead
            className="border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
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
            className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"
          >
            {page.map((row) => {
              prepareRow(row);
              const rowClass = selectedRow === row.id ? "bg-primary bg-opacity-60" : "";

              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className={`hover:bg-grey cursor-pointer ${rowClass}`}
                  onDoubleClick={() => onRowDoubleClick(row.original,row.index)}
                  onClick={() => {
                    setSelectedRow(row.id);
                    onRowClick(row.original);
                  }}
                >
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`border  text-left px-1 border-body-color text-ellipsis whitespace-nowrap  ${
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

export default DataTable;
