// import React, { useEffect, useRef, useState } from "react";
// import { useTable, useGlobalFilter, usePagination, useSortBy } from "react-table";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "antd";
// import { FaCheck } from "react-icons/fa";
// import { DownloadTableExcel } from "react-export-table-to-excel";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faSort, faSortUp, faSortDown } from "@fortawesome/free-solid-svg-icons";
// import Ainput from "@/components/atoms/Input";

// const MAX_CONTENT_LENGTH = 50; // Set your desired maximum content length

// const truncateText = (text) => {
//   return text.length > MAX_CONTENT_LENGTH
//     ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
//     : text;
// };

// const DataTable = ({
//   check,
//   columns,
//   data,
//   onRowDoubleClick,
//   setsellectedrowdata,
//   handleapprove,
//   handlereject,
//   selectValue,
//   height,
//   texta,
//   status,
//   handleRemark,
//   remark,
// }) => {
//   const [selectedRows, setSelectedRows] = useState([]);
//   const [selectAll, setSelectAll] = useState(false);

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

//   useEffect(() => {
//     if (!check) {
//       setSelectedRows([]);
//     }
//   }, [check]);

//   const toggleRowSelection = (rowId, rowData) => {
//     if (selectedRows.some((row) => row.id === rowId)) {
//       setSelectedRows(selectedRows.filter((row) => row.id !== rowId));
//       setsellectedrowdata(selectedRows.filter((row) => row.id !== rowId));
//     } else {
//       setSelectedRows([...selectedRows, { id: rowId, rowData }]);
//       setsellectedrowdata([...selectedRows, { id: rowId, rowData }]);
//     }
//   };

//   const toggleSelectAll = () => {
//     const newSelectedRows = selectAll
//       ? []
//       : data.map((row) => ({ id: row[selectValue], rowData: row }));
//     setSelectedRows(newSelectedRows);
//     setsellectedrowdata(newSelectedRows);
//     setSelectAll(!selectAll);
//   };

//   const handleRowClick = (rowId, rowData) => {
//     toggleRowSelection(rowId, rowData);
//   };

//   const { globalFilter } = state;
//   const tableRef = useRef(null);
//   return (
//     <div className="p-1">

//       <div className="flex gap-2 mb-2 justify-between">
//         <div className=" flex gap-x-2 bg-white dark:bg-primary dark:bg-opacity-10 p-2 items-center justify-center rounded shadow">
//           <div className="bg-primary bg-opacity-40  w-5 h-5 rounded-md"></div>
//           <div className="text-xs">Reapproval Cases</div>
//           <div className="bg-exit  w-5 h-5 rounded-md"></div>
//           <div className="text-xs">Cancelled Booking Cases</div>
//         </div>
//         <div className="flex gap-x-2">
//           <DownloadTableExcel
//             filename="data_export"
//             sheet="Sheet1"
//             currentTableRef={tableRef.current}
//           >
//             <Button className="hidden md:block" variant={"print"}>
//               Export to Excel
//             </Button>
//           </DownloadTableExcel>
//           <input
//             className="border-0 px-1.5 w-52 dark:text-white py-1.5 dark:bg-input w-1/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
//             type="text"
//             value={globalFilter || ""}
//             onChange={(e) => setGlobalFilter(e.target.value)}
//             placeholder="Search..."
//           />
//         </div>

//       </div>

//       <div
//         className="overflow-y-scroll no-visible-scrollbar"
//         style={{ height: height }}
//       >
//         <table
//           {...getTableProps()}
//           ref={tableRef}
//           className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2"
//         >
//           <thead
//             className="sticky top-0 z-1 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
//             style={{ borderRadius: "5px" }}
//           >
//             <tr>
//               <th className="border w-10 px-2">
//                 <FaCheck />
//               </th>
//               {headerGroups.map((headerGroup, headerIndex) => (
//                 <React.Fragment key={headerIndex}>
//                   {headerGroup.headers.map((column) => (
//                     <th
//                       key={column.id}
//                       {...column.getHeaderProps(column.getSortByToggleProps())}
//                       className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap font-semibold"
//                     >
//                       <span>{column.render("Header")}</span>
//                       <span className="ml-1">
//                         {column.isSorted ? (
//                           column.isSortedDesc ? (
//                             <FontAwesomeIcon icon={faSortDown} />
//                           ) : (
//                             <FontAwesomeIcon icon={faSortUp} />
//                           )
//                         ) : (
//                           <FontAwesomeIcon icon={faSort} />
//                         )}
//                       </span>
//                     </th>
//                   ))}
//                 </React.Fragment>
//               ))}
//             </tr>
//           </thead>

//           <tbody
//             {...getTableBodyProps()}
//             className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10 rounded-lg"
//           >
//             {page.map((row) => {
//               prepareRow(row);
//               const utd = row.values[selectValue];
//               const hasReappRemark = row.original.reapp_remark !== null;
//               const hasCancelled = row.original.is_cancelled;
//               return (
//                 <tr
//                   key={row.id}
//                   {...row.getRowProps()}
//                   className={`hover:bg-grey cursor-pointer ${selectedRows.some((row) => row.id === utd)
//                     ? "bg-gray-200"
//                     : ""
//                     } ${hasReappRemark ? "bg-primary bg-opacity-40" : ""} ${hasCancelled ? "bg-[#FF0000] text-white" : ""}`}
//                   onClick={() => handleRowClick(utd, row.original)}
//                   onDoubleClick={() => onRowDoubleClick(row.original)}
//                 >
//                   <td className="border text-left px-2 border-body-color">
//                     {row?.original?.status_khud_ka == null ? (
//                       <Checkbox
//                         checked={selectedRows.some((row) => row.id === utd)}
//                         onChange={() => toggleRowSelection(utd, row.original)}
//                       />
//                     ) : (
//                       row?.status_khud_ka
//                     )}
//                   </td>
//                   {row.cells.map((cell) => (
//                     <td
//                       key={cell.column.id}
//                       {...cell.getCellProps()}
//                       className={`border text-left border-body-color px-2 py-1 text-ellipsis whitespace-nowrap ${cell.column.align === "right"
//                         ? "text-right"
//                         : cell.column.align === "center"
//                           ? "text-center"
//                           : "text-left"
//                         }`}
//                     >
//                       <div
//                         title={cell.render("Cell")}
//                         className="text-xs font-semibold capitalize"
//                       >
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
//       {status == 2 && (
//         <div className="p-2 flex gap-2">
//           <Checkbox
//             checked={selectAll}
//             onChange={toggleSelectAll}
//             className="mt-5"
//           ></Checkbox>
//           <Button variant={"update"} onClick={handleapprove} className="mt-5">
//             {texta}
//           </Button>

//           <Button variant={"print"} onClick={handlereject} className="mt-5">
//             Reject
//           </Button>
//           <Ainput
//             title="Remark"
//             type="text"
//             name="remark"
//             value={remark}
//             handleInputChange={handleRemark}
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default DataTable;



























import React, { useEffect, useRef, useState } from "react";
import { useTable, useGlobalFilter, usePagination, useSortBy } from "react-table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "antd";
import { FaCheck } from "react-icons/fa";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSort, faSortUp, faSortDown, faFilter, faTimes } from "@fortawesome/free-solid-svg-icons";
import Ainput from "@/components/atoms/Input";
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
  status,
  handleRemark,
  remark,
  filterPosition = "header", 
  enableColumnFilters = true,
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [columnFilters, setColumnFilters] = useState({});
  const [activeFilter, setActiveFilter] = useState(null);
  const [filterSearchTerms, setFilterSearchTerms] = useState({});
  const filteredData = React.useMemo(() => {
    if (!data) return [];
    if (Object.keys(columnFilters).length === 0) return data;

    return data.filter((row) =>
      Object.entries(columnFilters).every(([key, value]) => {
        if (!value || value === "ALL") return true;
        return String(row[key]).toLowerCase().includes(String(value).toLowerCase());
      })
    );
  }, [data, columnFilters]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    state,
    setGlobalFilter,
  } = useTable(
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

  useEffect(() => {
    if (!check) {
      setSelectedRows([]);
    }
  }, [check]);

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
  };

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
  const tableRef = useRef(null);
  
  return (
    <div className="p-1">
      <div className="flex gap-2 mb-2 justify-between">
        <div className=" flex gap-x-2 bg-white dark:bg-primary dark:bg-opacity-10 p-2 items-center justify-center rounded shadow">
          <div className="bg-primary bg-opacity-40  w-5 h-5 rounded-md"></div>
          <div className="text-xs">Reapproval Cases</div>
          <div className="bg-exit  w-5 h-5 rounded-md"></div>
          <div className="text-xs">Cancelled Booking Cases</div>
        </div>
        <div className="flex gap-x-2">
          <DownloadTableExcel
            filename="data_export"
            sheet="Sheet1"
            currentTableRef={tableRef.current}
          >
            <Button className="hidden md:block" variant={"print"} size={"sm"}>
              Export to Excel
            </Button>
          </DownloadTableExcel>
          {filterPosition === "FilterData" && (
            <Button
              onClick={resetAllFilters}
              className="hidden md:block"
              variant={"save"}
              size={"sm"}
            >
              Reset Filters
            </Button>
          )}
          <input
             className="border h-[30px]  border-black px-1.5 w-52 text-black dark:text-white py-1.5 dark:bg-input rounded text-sm shadow-xl focus:outline-none focus:ring ease-linear transition-all duration-150"
              type="text"
            value={globalFilter || ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search..."
          />
        </div>
      </div>

      <div
        className="overflow-y-scroll no-visible-scrollbar"
        style={{ height: height }}
      >
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2"
        >
          {filterPosition === "FilterData" && enableColumnFilters && (
            <thead className="sticky top-0 z-[10px] bg-gray-100 dark:bg-dark-200 bg-[#e3f2fd] dark:bg-aaa">
              <tr>
                <th className="border w-10 px-2"></th>
                {headerGroups[0]?.headers.map((column) => {
                  const accessor = column.id;
                  const uniqueValues = getUniqueValues(accessor);

                  return (
                    <th key={accessor} className="border px-2 py-2 text-xs">
                      <div className="relative">
                        <select
                          onChange={(e) => handleFilterChange(accessor, e.target.value)}
                          value={columnFilters[accessor] || "ALL"}
                          className="w-full text-xs border rounded bg-white dark:bg-input px-1.5 py-1"
                          style={{ lineHeight: '20px' }}
                        >
                          <option value="ALL">{`Filter by ${column.render("Header")}`}</option>
                          {uniqueValues.map((value, i) => (
                            <option key={i} value={value} style={{ height: '20px', lineHeight: '20px' }}>
                              {String(value)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
          )}
          <thead
            className={`sticky ${filterPosition === "FilterData" && enableColumnFilters ? "top-[38px]" : "top-0"} z-1 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white`}
            style={{ borderRadius: "5px" }}
          >
            <tr>
              <th className="border w-10 px-2">
                <FaCheck />
              </th>
              {headerGroups.map((headerGroup, headerIndex) => (
                <React.Fragment key={headerIndex}>
                  {headerGroup.headers.map((column) => {
                    const accessor = column.id;
                    const hasFilter = columnFilters[accessor];

                    return (
                      <th
                        key={column.id}
                        {...column.getHeaderProps(column.getSortByToggleProps())}
                        className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap font-semibold"
                      >
                        <div className="flex items-center justify-between">
                          <span>{column.render("Header")}</span>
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
                              </div>
                            </div>
                          )}
                      </th>
                    );
                  })}
                </React.Fragment>
              ))}
            </tr>
          </thead>

          <tbody
            {...getTableBodyProps()}
            className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10 rounded-lg"
          >
            {page.map((row) => {
              prepareRow(row);
              const utd = row.values[selectValue];
              const hasReappRemark = row.original.reapp_remark !== null;
              const hasCancelled = row.original.is_cancelled;
              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className={`hover:bg-grey cursor-pointer ${selectedRows.some((row) => row.id === utd)
                    ? "bg-gray-200"
                    : ""
                    } ${hasReappRemark ? "bg-primary bg-opacity-40" : ""} ${hasCancelled ? "bg-[#FF0000] text-white" : ""}`}
                  onClick={() => handleRowClick(utd, row.original)}
                  onDoubleClick={() => onRowDoubleClick(row.original)}
                >
                  <td className="border text-left px-2 border-body-color">
                    {row?.original?.status_khud_ka == null ? (
                      <Checkbox
                        checked={selectedRows.some((row) => row.id === utd)}
                        onChange={() => toggleRowSelection(utd, row.original)}
                      />
                    ) : (
                      row?.status_khud_ka
                    )}
                  </td>
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`border text-left border-body-color px-2 py-1 text-ellipsis whitespace-nowrap ${cell.column.align === "right"
                        ? "text-right"
                        : cell.column.align === "center"
                          ? "text-center"
                          : "text-left"
                        }`}
                    >
                      <div
                        title={cell.render("Cell")}
                        className="text-xs font-semibold capitalize"
                      >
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
      {status == 2 && (
        <div className="p-2 flex gap-2">
          <Checkbox
            checked={selectAll}
            onChange={toggleSelectAll}
            className="mt-5"
          ></Checkbox>
          <Button variant={"update"} onClick={handleapprove} className="mt-5">
            {texta}
          </Button>

          <Button variant={"print"} onClick={handlereject} className="mt-5">
            Reject
          </Button>
          <Ainput
            title="Remark"
            type="text"
            name="remark"
            value={remark}
            handleInputChange={handleRemark}
          />
        </div>
      )}
    </div>
  );
};

export default DataTable;

















