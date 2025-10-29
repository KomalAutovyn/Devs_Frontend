"use client";
import React, { useRef } from "react";
import {
    useTable,
    useGlobalFilter,
    usePagination,
    useSortBy,
} from "react-table";
import { DownloadTableExcel } from "react-export-table-to-excel";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faSort,
    faSortUp,
    faSortDown,
} from "@fortawesome/free-solid-svg-icons";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import useExcelDownload from "@/app/hooks/excel-download";


const MAX_CONTENT_LENGTH = 40;

const truncateText = (text) => {
    return text?.length > MAX_CONTENT_LENGTH
        ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
        : text;
};

const DataTable = ({ columns, data, onRowDoubleClick, title, totalColumns, combinedTotals }) => {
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
        useSortBy,
        usePagination
    );
    const tableRef = useRef(null);
    const { globalFilter } = state;

    // Compute totals for specified columns
    const totals = totalColumns?.reduce((acc, columnName) => {
        acc[columnName] = data.reduce((sum, row) => sum + (row[columnName] || 0), 0);
        return acc;
    }, {});
    const { handleExcelDownload, isLoading } = useExcelDownload();
    const onclickExceldownload = () => {
        const filteredData = page.map((row) => {
            return row.original
        })
        if (totals) {
            const totalsRow = {};
            columns.forEach((col) => {
                if (col.accessor === "Ledger_Name") {
                    totalsRow[col.accessor] = "Total";
                } else if (totalColumns.includes(col.accessor)) {
                    totalsRow[col.accessor] = totals[col.accessor] || 0;
                } else {
                    totalsRow[col.accessor] = ""; // Fill empty for non-total columns
                }
            });
            filteredData.push(totalsRow);
        }

        // Add combined totals row if available
        if (combinedTotals) {
            const combinedTotalsRow = {};
            columns.forEach((col) => {
                if (col.accessor === "Ledger_Name") {
                    combinedTotalsRow[col.accessor] = "Combined Total";
                } else if (totalColumns.includes(col.accessor)) {
                    combinedTotalsRow[col.accessor] = combinedTotals[col.accessor] || 0;
                } else {
                    combinedTotalsRow[col.accessor] = ""; // Fill empty for non-total columns
                }
            });
            filteredData.push(combinedTotalsRow);
        }
        handleExcelDownload(columns, filteredData);
    }
    return (
        <div className="p-0">
            <div className="h-12 px-4 mt-2">
                <div className="flex items-center gap-2">
                    <SmallTitle text={title} />
                    <div className="flex gap-2 mt-0">
                        <Button className="hidden md:block w-[126px]" onClick={onclickExceldownload} size={'sm'} variant={"print"}
                            disabled={isLoading} loading={isLoading}
                        >
                            Export to Excel
                        </Button>
                        <input
                            className="border-0 px-1.5 w-52 text-black dark:text-white py-1.5 dark:bg-input w-1/4 rounded text-sm shadow-xl focus:outline-none focus:ring ease-linear transition-all duration-150"
                            type="text"
                            value={globalFilter || ""}
                            onChange={(e) => setGlobalFilter(e.target.value)}
                            placeholder="Search..."
                        />
                    </div>
                </div>
            </div>
            <div className={`overflow-y-scroll h-[400px] no-visible-scrollbar`}>
                <table
                    {...getTableProps()}
                    ref={tableRef}
                    className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2"
                >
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
                                        className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap"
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
                        className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10 rounded-lg text-black dark:text-white"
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
                                            className={`border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ${cell.column.align === "right"
                                                ? "text-right"
                                                : cell.column.align === "center"
                                                    ? "text-center"
                                                    : "text-left"
                                                }`}
                                        >
                                            <div title={cell.value} className="text-xs">
                                                {cell.value?.length > 40
                                                    ? truncateText(cell.value)
                                                    : cell.render("Cell")}
                                            </div>
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                    <tfoot className="sticky bottom-0 py-2  dark:bg-input text-black dark:text-white">
                        {/* Existing Totals Row */}
                        <tr className="bg-yellow">
                            {columns.map((col, index) => {
                                if (col.accessor === "Ledger_Name") {
                                    return (
                                        <td key={index} className="border px-2 py-2 text-left text-xs font-bold">
                                            Total
                                        </td>
                                    );
                                }
                                return (
                                    <td
                                        key={index}
                                        className="border px-2 py-2 text-sm text-right font-bold"
                                    >
                                        {totalColumns.includes(col.accessor)
                                            ? totals[col.accessor]?.toLocaleString() || 0
                                            : ""}
                                    </td>
                                );
                            })}
                        </tr>

                        {/* Combined Totals Row */}
                        {combinedTotals && (
                            <tr className="bg-save mt-4 dark:bg-gray-700">
                                {columns.map((col, index) => {
                                    if (col.accessor === "Ledger_Name") {
                                        return (
                                            <td key={index} className="border px-2 py-2 text-left text-xs font-bold">
                                                Combined Total
                                            </td>
                                        );
                                    }
                                    return (
                                        <td
                                            key={index}
                                            className="border px-2 py-2 text-sm text-right font-bold"
                                        >
                                            {totalColumns.includes(col.accessor)
                                                ? combinedTotals[col.accessor]?.toLocaleString() || 0
                                                : ""}
                                        </td>
                                    );
                                })}
                            </tr>
                        )}
                    </tfoot>
                </table>
            </div>
        </div>
    );
};

export default DataTable;
