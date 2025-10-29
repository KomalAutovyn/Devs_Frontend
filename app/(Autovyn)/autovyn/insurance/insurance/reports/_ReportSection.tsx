import React, { useState, useMemo, useRef } from "react";
import { useTable, useGlobalFilter, useSortBy } from "react-table";
import * as XLSX from "xlsx";
import { Button } from "@/components/ui/button";
import axios from "axios";

const ReportSection = ({ data, type, Type14, Type6 }) => {
  const [searchInput, setSearchInput] = useState("");

  const columns = useMemo(
    () =>
      data.length > 0
        ? Object.keys(data[0]).map((key) => ({
          Header: key.toUpperCase(),
          accessor: key,
        }))
        : [],
    [data]
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    setGlobalFilter,
  } = useTable(
    {
      columns,
      data,
    },
    useGlobalFilter, // Use global filter
    useSortBy // Use sorting
  );

  const tableRef = useRef(null); // Create a ref for the table

  const handleSearchInputChange = (e) => {
    const value = e.target.value || "";
    setGlobalFilter(value); // Update the global filter
    setSearchInput(value); // Update the search input state
  };
  const exportToExcel = () => {
    const wb = XLSX.utils.book_new();

    // Create a new array with the headers from the columns object
    const headers = columns.map((col) => col.Header);

    // Create a new data array with the headers and data rows
    const exportData = [
      headers, // Add the headers as the first row
      ...data.map((row) => columns.map((col) => row[col.accessor])),
    ];

    const ws = XLSX.utils.aoa_to_sheet(exportData);

    // Style headers with green background
    const headerRange = XLSX.utils.decode_range(ws["!ref"]);
    for (let C = headerRange.s.c; C <= headerRange.e.c; ++C) {
      const address = XLSX.utils.encode_col(C) + "1";
      if (!ws[address]) continue; // Skip if the cell does not exist
      ws[address].s = {
        fill: {
          patternType: "solid",
          fgColor: { rgb: "008800" }, // Dark green color
        },
        font: { bold: true, color: { argb: "FFFFFFFF" } }, // White text
        border: {
          top: { style: "medium", color: { rgb: "000000" } },
          bottom: { style: "medium", color: { rgb: "000000" } },
          left: { style: "medium", color: { rgb: "000000" } },
          right: { style: "medium", color: { rgb: "000000" } },
        },
      };
    }

    // Auto width calculation
    const colWidths = columns.map((col) => {
      const headerWidth = col.Header.length;
      const dataWidth = data.reduce((max, row) => {
        return Math.max(
          max,
          row[col.accessor] ? row[col.accessor].toString().length : 0
        );
      }, 0);
      return Math.max(headerWidth, dataWidth);
    });

    ws["!cols"] = colWidths.map((width) => ({ wch: width }));

    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, "Reports.xlsx");
  };

  return (
    <div className="p-4 overflow-hidden">
      <div className="flex justify-end mb-4 gap-2">
        {(type == '13') &&
          <Button
            className="hidden md:block"
            variant={"print"}
            onClick={Type14}
          >
            Export to Excel
          </Button>
        }
        {(type == '7') &&
          <Button
            className="hidden md:block"
            variant={"print"}
            onClick={Type6}
          >
            Export to Excel
          </Button>
        }
        {(type != '13' && type != '7') &&
          <Button
            className="hidden md:block"
            variant={"print"}
            onClick={exportToExcel}
          >
            Export to Excel
          </Button>
        }
        <input
          value={searchInput}
          onChange={handleSearchInputChange}
          placeholder={"Search..."}
          className=" px-4 py-2 w-80 text-black dark:text-white dark:bg-gray-800 rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150"
        />
      </div>
      <div className="overflow-y-scroll overflow-x-scroll h-[600px] no-scrollbar">
        {data.length > 0 ? (
          <table
            {...getTableProps()}
            className="w-full min-w-max"
            ref={tableRef}
          >
            {" "}
            {/* Attach the ref to the table */}
            <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white">
              {headerGroups.map((headerGroup) => (
                <tr {...headerGroup.getHeaderGroupProps()}>
                  {headerGroup.headers.map((column) => (
                    <th
                      {...column.getHeaderProps(column.getSortByToggleProps())}
                      className="border text-sm text-left px-2 py-3 whitespace-nowrap uppercase font-bold"
                    >
                      {column.render("Header")}
                      <span>
                        {column.isSorted
                          ? column.isSortedDesc
                            ? " 🔽"
                            : " 🔼"
                          : ""}
                      </span>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody
              {...getTableBodyProps()}
              className="bg-white bg-opacity-60 dark:bg-gray-800 dark:bg-opacity-10 rounded-b-lg"
            >
              {rows.map((row, rowIndex) => {
                prepareRow(row);
                return (
                  <tr
                    {...row.getRowProps()}
                    className={`${rowIndex % 2 === 0
                      ? "bg-gray-100 dark:bg-gray-900"
                      : "bg-gray-200 dark:bg-gray-800"
                      } hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer border-b border-body-color text-sm`}
                  >
                    {row.cells.map((cell, index) => (
                      <td
                        {...cell.getCellProps()}
                        className={`px-2 py-2 ${index < row.cells.length - 1
                          ? "border-r border-body-color"
                          : ""
                          } uppercase font-bold whitespace-nowrap`}
                      >
                        {typeof cell.value === "string"
                          ? cell.value.toUpperCase()
                          : cell.value}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-4 text-gray-500">No data found</div>
        )}
      </div>
    </div>
  );
};

export default ReportSection;
