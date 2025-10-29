// "use client";
// import React, { useRef } from "react";
// import { useTable, useGlobalFilter, usePagination, useSortBy } from "react-table";
// import * as XLSX from "xlsx";
// import SmallTitle from "@/components/atoms/smallTitle";
// import { Button } from "@/components/ui/button";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faSort, faSortUp, faSortDown } from "@fortawesome/free-solid-svg-icons";
// import useExcelDownload from "@/app/hooks/excel-download";
// import { CgSpinner } from "react-icons/cg";

// const MAX_CONTENT_LENGTH = 50; // Set your desired maximum content length

// const truncateText = (text) => {
//   return text.length > MAX_CONTENT_LENGTH
//     ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
//     : text;
// };
// const DataTable = ({ columns, data, onRowDoubleClick, title , excelname}) => {
//   const {
//     getTableProps,
//     getTableBodyProps,
//     headerGroups,
//     prepareRow,
//     page,
//     state,
//     setGlobalFilter,
//   } = useTable(
//     { columns, data, initialState: { pageSize: data?.length || 100000 } },
//     useGlobalFilter,
//     useSortBy,
//     usePagination
//   );
//   const tableRef = useRef(null);
//   const { globalFilter } = state;


//   const exportToExcel = () => {
//     const wb = XLSX.utils.book_new();

//     // Create a new array with the headers from the columns object
//     const headers = columns.map(col => col.Header);

//     // Create a new data array with the headers and data rows
//     const exportData = [
//       headers, // Add the headers as the first row
//       ...data.map(row => columns.map(col => row[col.accessor])),
//     ];

//     const ws = XLSX.utils.aoa_to_sheet(exportData);

//     // Style headers with green background
//     const headerRange = XLSX.utils.decode_range(ws['!ref']);
//     for (let C = headerRange.s.c; C <= headerRange.e.c; ++C) {
//       const address = XLSX.utils.encode_col(C) + "1";
//       if (!ws[address]) continue; // Skip if the cell does not exist
//       ws[address].s = {
//         fill: {
//           patternType: "solid",
//           fgColor: { rgb: "008800" },  // Dark green color
//         },
//         font: { bold: true, color: { argb: "FFFFFFFF" } }, // White text
//         border: {
//           top: { style: "medium", color: { rgb: "000000" } },
//           bottom: { style: "medium", color: { rgb: "000000" } },
//           left: { style: "medium", color: { rgb: "000000" } },
//           right: { style: "medium", color: { rgb: "000000" } },
//         }
//       };
//     }


//     // Auto width calculation
//     const colWidths = columns.map(col => {
//       const headerWidth = col.Header.length;
//       const dataWidth = data.reduce((max, row) => {
//         return Math.max(max, row[col.accessor] ? row[col.accessor].toString().length : 0);
//       }, 0);
//       return Math.max(headerWidth, dataWidth);
//     });

//     ws['!cols'] = colWidths.map(width => ({ wch: width }));

//     XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
//     XLSX.writeFile(wb, `${excelname}.xlsx`);
//   };

//   const { handleExcelDownload, isLoading } = useExcelDownload();
//   const onclickExceldownload = () => {
//     const filteredData = page.map((row) => {
//       return row.original
//     })
//     handleExcelDownload(columns, filteredData);
//   }

//   return (
//     <div className="p-1">
//       <div className="rounded-t dark:bg-opacity-10 px-6 ">
//         <div className="flex items-center ">
//           <SmallTitle text={title} />
//           <div className="flex gap-2">
//           <Button className="hidden md:block w-[126px]" onClick={onclickExceldownload} size={'sm'} variant={"print"}
//               disabled={isLoading}
//             >
//               {isLoading ? (
//                 <CgSpinner className="animate-spin text-xl mx-auto text-white" /> // Spinner icon
//               ) : (
//                 'Export to Excel'
//               )}
//             </Button>
//             <input
//               className="border-0 px-1.5 w-52 text-black dark:text-white py-1.5 dark:bg-input w-1/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
//               type="text"
//               value={globalFilter || ""}
//               onChange={(e) => setGlobalFilter(e.target.value)}
//               placeholder="Search..."
//             />
//           </div>
//         </div>
//       </div>
//       <div className="flex mt-1 mb-1 rounded-xl justify-end "></div>

//       <div className={`overflow-y-scroll h-[400px] no-visible-scrollbar`}>
//         <table
//           {...getTableProps()}
//           ref={tableRef}
//           className="table-auto  w-full uppercase text-sm font-bold shadow rounded-lg p-2 "
//         >
//           <thead
//             className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
//             style={{ borderRadius: "5px" }}
//           >
//             {headerGroups.map((headerGroup, headerIndex) => (
//               <tr key={headerIndex} className="border-b border-body-color"
//                 {...headerGroup.getHeaderGroupProps()}
//               >
//                 {headerGroup.headers.map((column) => (
//                   <th
//                     key={column}
//                     {...column?.getHeaderProps(column.getSortByToggleProps())}
//                     className=" border text-sm text-left px-2 py-3 text-ellipsis whitespace-nowrap "
//                   >
//                     <span>{column.render("Header")}</span>
//                     <span className="ml-1">
//                       {column.isSorted ? (
//                         column.isSortedDesc ? (
//                           <FontAwesomeIcon icon={faSortDown} />
//                         ) : (
//                           <FontAwesomeIcon icon={faSortUp} />
//                         )
//                       ) : (
//                         <FontAwesomeIcon icon={faSort} />
//                       )}
//                     </span>
//                   </th>
//                 ))}
//               </tr>
//             ))}
//           </thead>

//           <tbody
//             {...getTableBodyProps()}
//             className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg text-black dark:text-white"
//           >
//             {page.map((row) => {
//               prepareRow(row);
//               return (
//                 <tr
//                   key={row.id}
//                   {...row.getRowProps()}
//                   className="hover:bg-grey cursor-pointer"
//                   onDoubleClick={() => onRowDoubleClick(row.original)}
//                 >
//                   {row.cells.map((cell) => (
//                     <td
//                       key={cell.column.id}
//                       {...cell.getCellProps()}
//                       className={`border  text-left px-2 border-body-color  py-2 text-ellipsis whitespace-nowrap  ${cell.column.align === "right"
//                         ? "text-right"
//                         : cell.column.align === "center"
//                           ? "text-center"
//                           : "text-left"
//                         }`}
//                     >
//                       <div title={cell.value} className="text-sm">
//                         {truncateText(cell.render("Cell"))}
//                       </div>
//                     </td>
//                   ))}
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default DataTable;







"use client";
import React, { useRef, useState } from "react";
import { useTable, useGlobalFilter, usePagination, useSortBy, useFilters } from "react-table";
import { DownloadTableExcel } from "react-export-table-to-excel";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSort, faSortUp, faSortDown, faFilter, faTimes } from "@fortawesome/free-solid-svg-icons";

const MAX_CONTENT_LENGTH = 50;

const truncateText = (text) => {
  return text?.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const DataTable = ({ 
  columns, 
  data, 
  onRowDoubleClick, 
  title,
  enableColumnFilters = true, // New prop to enable/disable column filters
  filterPosition = "header"   // New prop to control filter position
}) => {
  // State for managing filters
  const [columnFilters, setColumnFilters] = useState({});
  const [activeFilter, setActiveFilter] = useState(null);
  const tableRef = useRef(null);

  // Table instance with filters
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    state,
    setGlobalFilter,
    setFilter,
  } = useTable(
    { 
      columns, 
      data, 
      initialState: { pageSize: data?.length || 100000 },
      autoResetFilters: false,
    },
    useFilters,
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  // Get unique values for filter dropdowns
  const getUniqueValues = (accessor) => {
    const uniqueValues = new Set();
    data?.forEach((row) => {
      const value = row[accessor];
      if (value !== undefined && value !== null && value !== "") {
        uniqueValues.add(value);
      }
    });
    return Array.from(uniqueValues).sort();
  };

  // Handle filter changes
  const handleFilterChange = (accessor, value) => {
    setColumnFilters(prev => ({ ...prev, [accessor]: value === "ALL" ? null : value }));
    setFilter(accessor, value === "ALL" ? undefined : value);
  };

  // Clear a specific filter
  const clearFilter = (accessor) => {
    setColumnFilters(prev => {
      const newFilters = { ...prev };
      delete newFilters[accessor];
      return newFilters;
    });
    setFilter(accessor, undefined);
    setActiveFilter(null);
  };

  // Toggle filter dropdown
  const toggleFilterDropdown = (accessor) => {
    setActiveFilter(activeFilter === accessor ? null : accessor);
  };

  // Reset all filters
  const handleResetFilters = () => {
    setGlobalFilter("");
    setColumnFilters({});
    setActiveFilter(null);
    headerGroups.forEach(headerGroup => {
      headerGroup.headers.forEach(column => {
        setFilter(column.id, undefined);
      });
    });
  };

  const { globalFilter } = state;

  return (
    <div className="p-1">
      <div className="rounded-t dark:bg-opacity-10 px-6 ">
        <div className="flex items-center ">
          <SmallTitle text={title} />
          <div className="flex gap-2">
            <DownloadTableExcel
              filename="data_export"
              sheet="Sheet1"
              currentTableRef={tableRef.current}
            >
              <Button className="hidden md:block" variant={"print"} size={'sm'}>
                Export to Excel
              </Button>
            </DownloadTableExcel>
            {/* Added Reset Filters button */}
            <Button
              onClick={handleResetFilters}
              className="hidden md:block"
              variant={"save"}
              size={'sm'}
            >
              Reset Filters
            </Button>
            <input
              className="border-0 px-1.5 w-52 text-black dark:text-white py-1.5 dark:bg-input w-1/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
              type="text"
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search..."
            />
          </div>
        </div>
      </div>
      <div className="flex mt-1 mb-1 rounded-xl justify-end "></div>

      <div className={`overflow-y-scroll h-[400px] no-visible-scrollbar`}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto w-full uppercase text-sm font-bold shadow rounded-lg p-2"
        >
          {/* Filter row when position is "FilterData" */}
          {enableColumnFilters && filterPosition === "FilterData" && (
            <thead className="sticky top-0 z-[10px] bg-gray-100 dark:bg-dark-200 bg-[#e3f2fd] dark:bg-aaa">
              <tr>
                {headerGroups[0].headers.map((column) => {
                  const accessor = column.id;
                  const uniqueValues = getUniqueValues(accessor);
                  
                  return (
                    <th key={accessor} className="border px-2 py-2 text-xs">
                      <select
                        onChange={(e) => handleFilterChange(accessor, e.target.value)}
                        value={columnFilters[accessor] || "ALL"}
                        className="w-full text-xs border rounded bg-white dark:bg-input px-1.5 py-1"
                      >
                        <option value="ALL">Filter by {column.render("Header")}</option>
                        {uniqueValues.map((value, i) => (
                          <option key={i} value={value}>
                            {truncateText(String(value))}
                          </option>
                        ))}
                      </select>
                    </th>
                  );
                })}
              </tr>
            </thead>
          )}

          <thead
            className={`sticky ${
              filterPosition === "FilterData" ? "top-[38px]" : "top-0"
            } z-10 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white`}
            style={{ borderRadius: "5px" }}
          >
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr key={headerIndex} className="border-b border-body-color"
                {...headerGroup.getHeaderGroupProps()}
              >
                {headerGroup.headers.map((column) => {
                  const accessor = column.id;
                  const hasFilter = columnFilters[accessor];
                  
                  return (
                    <th
                      key={column.id}
                      {...column.getHeaderProps(column.getSortByToggleProps())}
                      className="border text-sm text-left px-2 py-3 text-ellipsis whitespace-nowrap"
                    >
                      <div className="flex items-center justify-between">
                        <span>{column.render("Header")}</span>
                        <div className="flex items-center ml-2">
                          {/* Filter icon */}
                          {enableColumnFilters && filterPosition === "header" && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFilterDropdown(accessor);
                              }}
                              className={`ml-1 ${hasFilter ? "text-blue-500" : "text-gray-400"}`}
                            >
                              <FontAwesomeIcon icon={faFilter} size="xs" />
                            </button>
                          )}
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
                        </div>
                      </div>

                      {/* Filter dropdown when position is "header" */}
                      {enableColumnFilters &&
                        filterPosition === "header" &&
                        activeFilter === accessor && (
                          <div className="relative mt-1">
                            <div className="absolute z-20 w-full bg-white dark:bg-dark-200 shadow-lg rounded border border-gray-200 p-2">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-semibold">
                                  Filter by {column.render("Header")}
                                </span>
                                <button
                                  onClick={() => clearFilter(accessor)}
                                  className="text-xs text-red-500"
                                >
                                  <FontAwesomeIcon icon={faTimes} />
                                </button>
                              </div>
                              <select
                                className="w-full p-1 text-xs border rounded bg-white dark:bg-dark-300"
                                value={columnFilters[accessor] || "ALL"}
                                onChange={(e) => handleFilterChange(accessor, e.target.value)}
                              >
                                <option value="ALL">All {column.render("Header")}</option>
                                {getUniqueValues(accessor).map((value, i) => (
                                  <option key={i} value={value}>
                                    {truncateText(String(value))}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        )}
                    </th>
                  );
                })}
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
                      className={`border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ${
                        cell.column.align === "right"
                          ? "text-right"
                          : cell.column.align === "center"
                          ? "text-center"
                          : "text-left"
                      }`}
                    >
                      <div title={cell.value} className="text-sm">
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

