"use client";
import React from "react";
import { useTable, useGlobalFilter, usePagination } from "react-table";

const MAX_CONTENT_LENGTH = 50;
const truncateText = (text) => {
  return text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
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
  const { globalFilter } = state;

  return (
    <div className="">
      <div className="rounded-t  px-2  py-1">
        <div className="flex justify-between items-center ">
          <span className="text-xs font-bold text-ellipsis whitespace-nowrap">
            {title}
          </span>
          <input
            className="border-0 px-1.5 w-28 dark:text-white py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
            type="text"
            value={globalFilter || ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search..."
          />
        </div>
      </div>
      <hr className="bg-body-color my-1" />
      <div className="flex mt-1 mb-1 rounded-xl justify-end "></div>

      <div className={`overflow-y-scroll h-[200px] no-visible-scrollbar`}>
        <table
          {...getTableProps()}
          className="table-auto  uppercase text-xs font-bold shadow rounded-lg p-2 w-full"
        >
          <thead
            className="border-b border-body-color h-2 bg-white dark:bg-input text-black dark:text-white"
            style={{ borderRadius: "5px" }}
          >
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr key={headerIndex} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    key={column}
                    {...column.getHeaderProps()}
                    className=" border text-xs text-left px-1 py-1 text-ellipsis whitespace-nowrap "
                  >
                    <span className="">{column.render("Header")}</span>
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
                      className={`border  text-left px-1 border-body-color  py-1 text-ellipsis whitespace-nowrap  ${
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
