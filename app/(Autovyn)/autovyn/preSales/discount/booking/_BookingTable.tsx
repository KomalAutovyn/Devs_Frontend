// "use client";
// import React, { useRef } from "react";
// import { useTable, useGlobalFilter, usePagination } from "react-table";
// import { DownloadTableExcel } from "react-export-table-to-excel";
// import SmallTitle from "@/components/atoms/smallTitle";
// import { Button } from "@/components/ui/button";
// import useExcelDownload from "@/app/hooks/excel-download";
// import { CgSpinner } from "react-icons/cg";

// const MAX_CONTENT_LENGTH = 50; // Set your desired maximum content length

// const truncateText = (text) => {
//   return text.length > MAX_CONTENT_LENGTH
//     ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
//     : text;
// };
// const getStatusStyles = (status1, status2, isgd, final, isReapproval) => {
//   console.log(final, "final approval")
//   if (isReapproval) return { backgroundColor: "rgb(0, 0, 255)", color: "white" };
//   if ((status1 == null || status2 == null) && isgd === "Yes" && final == null) {
//     return { backgroundColor: "rgb(255, 255, 200)", color: "black" }; // Light yellow
//   } else if (final == 1) {
//     return { backgroundColor: "rgb(200, 255, 200)", color: "black" }; // Light green
//   } else if (final == 0) {
//     return { backgroundColor: "rgb(255, 200, 200)", color: "black" }; // Light red
//   }
//   return {}; // Default styles if no condition matches
// };
// const DataTable = ({ columns, data, onRowDoubleClick, title }) => {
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
//     usePagination
//   );
//   const tableRef = useRef(null);
//   const { globalFilter } = state;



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
//               className="border-0 px-1.5  text-black dark:text-white py-1.5 dark:bg-input w-2/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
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
//           className="table-auto  w-full uppercase text-xs font-bold shadow rounded-lg p-2 "
//         >
//           <thead
//             className=" sticky top-0 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
//             style={{ borderRadius: "5px" }}
//           >
//             {headerGroups.map((headerGroup, headerIndex) => (
//               <tr key={headerIndex} {...headerGroup.getHeaderGroupProps()}>
//                 {headerGroup.headers.map((column) => (
//                   <th
//                     key={column}
//                     {...column.getHeaderProps()}
//                     className=" border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap "
//                   >
//                     <span>{column.render("Header")}</span>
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
//               const { status1, status2, isgd, final, isReapproval } = row.original; // Assuming status1 and status2 are part of the row data
//               const { backgroundColor, color } = getStatusStyles(
//                 status1,
//                 status2,
//                 isgd,
//                 final,
//                 isReapproval
//               );
//               return (
//                 <tr
//                   key={row.id}
//                   {...row.getRowProps()}
//                   className="hover:bg-grey cursor-pointer"
//                   onDoubleClick={() => onRowDoubleClick(row.original)}
//                   style={{ backgroundColor, color }} // Apply background and text color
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
//                       <div title={cell.render("Cell")} className="text-xs">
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
import React, { useState, useRef } from "react";
import { useTable, useGlobalFilter, usePagination, useSortBy } from "react-table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSort,
  faSortUp,
  faSortDown,
  faFilter,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import useExcelDownload from "@/app/hooks/excel-download";
import { CgSpinner } from "react-icons/cg";
import Fselect from "@/components/atoms/Fselect";

const MAX_CONTENT_LENGTH = 50;

const truncateText = (text) => {
  return text?.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const globalFilterFunction = (rows, columnIds, filterValue) => {
  return rows.filter((row) =>
    columnIds.some((id) => {
      const value = row.values[id];
      return String(value).toLowerCase().includes(filterValue.toLowerCase());
    })
  );
};

const getStatusStyles = (status1, status2, isgd, final, isReapproval) => {
  if (isReapproval) return { backgroundColor: "rgb(0, 0, 255)", color: "white" };
  if ((status1 == null || status2 == null) && isgd === "Yes" && final == null) {
    return { backgroundColor: "rgb(255, 255, 200)", color: "black" };
  } else if (final == 1) {
    return { backgroundColor: "rgb(200, 255, 200)", color: "black" };
  } else if (final == 0) {
    return { backgroundColor: "rgb(255, 200, 200)", color: "black" };
  }
  return {};
};

const DataTable = ({
  columns,
  data,
  onRowDoubleClick,
  title,
  enableColumnFilters = true,
  filterPosition = "header",
  numericFilterColumns = [],
  ischeckbox = false,
}) => {
  const tableRef = useRef(null);
  const [columnFilters, setColumnFilters] = useState({});
  const [activeFilter, setActiveFilter] = useState(null);
  const [filterSearchTerms, setFilterSearchTerms] = useState({});

  const filteredData = React.useMemo(() => {
    if (!data) return [];
    if (Object.keys(columnFilters).length === 0) return data;

    return data.filter((row) =>
      Object.entries(columnFilters).every(([key, value]) => {
        if (!value || value === "ALL") return true;
        if (key.endsWith('_operator')) return true;

        const operator = columnFilters[`${key}_operator`] || "=";
        const rowValue = row[key];
        const filterValue = value;

        if (numericFilterColumns.includes(key) && !isNaN(filterValue)) {
          const numRowValue = parseFloat(rowValue);
          const numFilterValue = parseFloat(filterValue);

          if (isNaN(numRowValue)) return false;

          switch (operator) {
            case ">": return numRowValue > numFilterValue;
            case "<": return numRowValue < numFilterValue;
            case ">=": return numRowValue >= numFilterValue;
            case "<=": return numRowValue <= numFilterValue;
            default: return numRowValue === numFilterValue;
          }
        }

        return String(rowValue).toLowerCase().includes(String(value).toLowerCase());
      })
    );
  }, [data, columnFilters, numericFilterColumns]);

  const tableInstance = useTable(
    {
      columns,
      data: filterPosition === "FilterData" ? filteredData : data,
      initialState: { pageSize: data?.length || 100000 },
      globalFilter: globalFilterFunction,
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    state,
    setGlobalFilter,
  } = tableInstance;

  const { globalFilter } = state;

  const { handleExcelDownload, isLoading } = useExcelDownload();

  const onclickExceldownload = () => {
    const exportData = page.map((row) => row.original);
    handleExcelDownload(columns, exportData);
  };

  const getUniqueValues = (accessor) => {
    const uniqueValues = new Set();
    data?.forEach((row) => {
      const value = row[accessor];
      if (
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
      ) {
        uniqueValues.add(value);
      }
    });
    return Array.from(uniqueValues).sort();
  };

  const handleFilterChange = (accessor, value) => {
    setColumnFilters((prev) => ({
      ...prev,
      [accessor]: value === "ALL" ? null : value,
    }));
  };

  const clearFilter = (accessor) => {
    setColumnFilters((prev) => {
      const newFilters = { ...prev };
      delete newFilters[accessor];
      delete newFilters[`${accessor}_operator`];
      return newFilters;
    });
    setActiveFilter(null);
  };

  const toggleFilterDropdown = (accessor) => {
    setActiveFilter(activeFilter === accessor ? null : accessor);
  };

  const resetAllFilters = () => {
    setGlobalFilter("");
    setColumnFilters({});
    setActiveFilter(null);
    setFilterSearchTerms({});
  };

  return (
    <div className="p-1">
      <div className="rounded-t dark:bg-opacity-10 px-6 ">
        <div className="flex items-center ">
          <SmallTitle text={title} />
          <div className="flex gap-2">
            <Button className="hidden md:block w-[126px]" onClick={onclickExceldownload} size={'sm'} variant={"print"}
              disabled={isLoading}
            >
              {isLoading ? (
                <CgSpinner className="animate-spin text-xl mx-auto text-white" />
              ) : (
                'Export to Excel'
              )}
            </Button>
            {filterPosition === "FilterData" && (
              <Button
                onClick={resetAllFilters}
                className="hidden md:block w-[126px]"
                size={"sm"}
                variant={"save"}
              >
                Reset Filters
              </Button>
            )}
            <input
              className="border-0 px-1.5  text-black dark:text-white py-1.5 dark:bg-input w-2/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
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
          className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2 "
        >
          {/* Filter row - only shown when filterPosition="FilterData" */}
          {filterPosition === "FilterData" && enableColumnFilters && (
            <thead className="sticky top-0  bg-gray-100 dark:bg-dark-200 bg-[#e3f2fd] dark:bg-aaa">
              <tr>
                {ischeckbox && <th className="border px-2 py-2"></th>}
                {headerGroups[0]?.headers.map((column) => {
                  const accessor = column.id;
                  const isNumericFilter = numericFilterColumns.includes(accessor);
                  const uniqueValues = getUniqueValues(accessor);

                  return (
                    <th key={accessor} className="border px-2 py-2 text-xs">
                      <div className="relative">
                        {isNumericFilter ? (
                          <div className="flex gap-1">
                            <select
                              className="w-[50px] text-xs border rounded bg-white dark:bg-input px-1 py-1"
                              value={columnFilters[`${accessor}_operator`] || "="}
                              onChange={(e) => handleFilterChange(`${accessor}_operator`, e.target.value)}
                            >
                              <option value="=">=</option>
                              <option value=">">{">"}</option>
                              <option value="<">{"<"}</option>
                              <option value=">=">{">="}</option>
                              <option value="<=">{"<="}</option>
                            </select>
                            <input
                              type="number"
                              className="w-[100px] text-xs border rounded bg-white dark:bg-input px-1 py-1"
                              value={columnFilters[accessor] || ""}
                              onChange={(e) => handleFilterChange(accessor, e.target.value)}
                              placeholder="Value"
                            />
                          </div>
                        ) : (
                          <select
                            onChange={(e) => handleFilterChange(accessor, e.target.value)}
                            value={columnFilters[accessor] || "ALL"}
                            className="w-full text-xs border rounded bg-white dark:bg-input px-1.5 py-1"
                          >
                            <option value="ALL">{`Filter by ${column.render("Header")}`}</option>
                            {uniqueValues.map((value, i) => (
                              <option key={i} value={value}>
                                {String(value)}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
          )}

          {/* Main table header */}
          <thead
            className={`sticky ${filterPosition === "FilterData" && enableColumnFilters ? "top-[38px]" : "top-0"} border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white`}
          >
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr
                key={headerIndex}
                className="border-b border-body-color"
                {...headerGroup.getHeaderGroupProps()}
              >
                {headerGroup.headers.map((column) => {
                  const accessor = column.id;
                  const hasFilter = columnFilters[accessor];
                  const isNumericFilter = numericFilterColumns.includes(accessor);

                  return (
                    <th
                      key={accessor}
                      {...column.getHeaderProps(column.getSortByToggleProps())}
                      className="border text-left px-2 py-3 text-ellipsis whitespace-nowrap"
                    >
                      <div className="flex items-center justify-between">
                        <span>
                          {String(column.render("Header")).toUpperCase()}
                        </span>

                        <div className="flex items-center ml-2">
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

                      {enableColumnFilters &&
                        filterPosition === "header" &&
                        activeFilter === accessor && (
                          <div className="relative mt-1">
                            <div className="absolute  w-full bg-white dark:bg-dark-200 shadow-lg rounded border border-gray-200 p-2">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs ">
                                  Filter by {column.render("Header")}
                                </span>
                                <button
                                  onClick={() => clearFilter(accessor)}
                                  className="text-xs text-red-500"
                                >
                                  <FontAwesomeIcon icon={faTimes} />
                                </button>
                              </div>
                              {isNumericFilter ? (
                                <div className="flex gap-1">
                                  <select
                                    className="w-[50px] text-xs border rounded bg-white dark:bg-dark-300 px-1 py-1"
                                    value={columnFilters[`${accessor}_operator`] || "="}
                                    onChange={(e) => handleFilterChange(`${accessor}_operator`, e.target.value)}
                                  >
                                    <option value="=">=</option>
                                    <option value=">">{">"}</option>
                                    <option value="<">{"<"}</option>
                                    <option value=">=">{">="}</option>
                                    <option value="<=">{"<="}</option>
                                  </select>
                                  <input
                                    type="number"
                                    className="w-[100px] text-xs border rounded bg-white dark:bg-dark-300 px-1 py-1"
                                    value={columnFilters[accessor] || ""}
                                    onChange={(e) => handleFilterChange(accessor, e.target.value)}
                                    placeholder="Value"
                                  />
                                </div>
                              ) : (
                                <div className="flex flex-col gap-1">
                                  <input
                                    type="text"
                                    placeholder="Search options..."
                                    value={filterSearchTerms[accessor] || ""}
                                    onChange={(e) =>
                                      setFilterSearchTerms((prev) => ({
                                        ...prev,
                                        [accessor]: e.target.value,
                                      }))
                                    }
                                    className="w-full text-xs border rounded bg-white dark:bg-dark-300 px-1 py-0.5"
                                  />
                                  <Fselect
                                    title={`Filter by ${column.render("Header")}`}
                                    name={accessor}
                                    option={getUniqueValues(accessor).map((v) => ({ value: v, label: String(v) }))}
                                    handleInputChange={(name, value) => handleFilterChange(name, value)}
                                    initialValue={columnFilters[accessor] || null}
                                    isSelectAll={true}
                                  />
                                </div>
                              )}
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
              const { status1, status2, isgd, final, isReapproval } = row.original;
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
                  style={{ backgroundColor, color }}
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