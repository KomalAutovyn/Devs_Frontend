
"use client";
import React, { useState, useRef, useEffect } from "react";
import {
  useTable,
  useGlobalFilter,
  usePagination,
  useSortBy,
} from "react-table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSort,
  faSortUp,
  faSortDown,
  faFilter,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { CgSpinner } from "react-icons/cg";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import { Checkbox } from "antd";
import useExcelDownload from "@/app/hooks/excel-download";

const MAX_CONTENT_LENGTH = 400;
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
  height,
  size,
  onRowCountChange,
  enableColumnFilters = true,
  filterPosition = "header",
  selectValue,
  onRowClick,
  setSelectedRows,
  selectedRows = [],
  check,
  onlyOnecheck = false,
  ischeckbox = false,
  handleapprove,
  handlereject,
  texta,
  textr,
  showRejectButton,
  columnsDownload,
  numericFilterColumns = [],
  rowColorCondition, // New prop for conditional row coloring
}) => {
  const [columnFilters, setColumnFilters] = useState({});
  const [activeFilter, setActiveFilter] = useState(null);
  const [selectAll, setSelectAll] = useState(false);
  const [isSelectedselect, setisSelectedselect] = useState([]);
  const tableContainerRef = useRef(null);

  const filteredData = React.useMemo(() => {
    if (!data) return [];
    if (Object.keys(columnFilters).length === 0) return data;

    return data.filter((row) =>
      Object.entries(columnFilters).every(([key, value]) => {
        if (!value || value === "ALL") return true;
        if (key.endsWith("_operator")) return true;

        const operator = columnFilters[`${key}_operator`] || "=";
        const rowValue = row[key];
        const filterValue = value;

        if (numericFilterColumns.includes(key) && !isNaN(filterValue)) {
          const numRowValue = parseFloat(rowValue);
          const numFilterValue = parseFloat(filterValue);

          if (isNaN(numRowValue)) return false;

          switch (operator) {
            case ">":
              return numRowValue > numFilterValue;
            case "<":
              return numRowValue < numFilterValue;
            case ">=":
              return numRowValue >= numFilterValue;
            case "<=":
              return numRowValue <= numFilterValue;
            default:
              return numRowValue === numFilterValue;
          }
        }

        return String(rowValue)
          .toLowerCase()
          .includes(String(value).toLowerCase());
      })
    );
  }, [data, columnFilters, numericFilterColumns]);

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
      data: filteredData,
      initialState: { pageSize: filteredData?.length || 100000 },
      autoResetFilters: false,
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const { globalFilter } = state;

  useEffect(() => {
    if (onRowCountChange) {
      onRowCountChange(page.length);
    }
  }, [page, onRowCountChange]);

  useEffect(() => {
    if (!check && setSelectedRows) {
      setSelectedRows([]);
    }
  }, [check]);

  const getUniqueValues = (accessor) => {
    const uniqueValues = new Set();
  
    data?.forEach((row) => {
      let value = row[accessor];
      if (value !== undefined && value !== null) {
        // Only split for Acnt_Date
        if (accessor === 'Acnt_Date' && typeof value === 'string') {
          value = value.split('T')[0]; // Keep only the date
        }
        uniqueValues.add(value);
      }
    });
  
    return Array.from(uniqueValues)
      .sort()
      .map((val) => ({
        label: val,
        value: val,
      }));
  };
  

  const { handleExcelDownload, isLoading } = useExcelDownload();

  const onclickExceldownload = () => {
    const formatDateToDDMMYYYY = (dateInput) => {
      if (!dateInput) return ""; // handle null/undefined
      const date = new Date(dateInput);
      if (isNaN(date)) return ""; // handle invalid date
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      return `${day}-${month}-${year}`;
    };
  
    const getMonthCode = (dateInput) => {
      if (!dateInput) return "";
      const date = new Date(dateInput);
      if (isNaN(date)) return "";
      return String(date.getMonth() + 1); // just the month number like "7"
    };
  
    // ✅ Format filteredData
    const filteredData = page.map((row) => {
      const item = row.original;
  
      return {
        ...item,
        Acnt_Date: formatDateToDDMMYYYY(item.Acnt_Date),
        App1_Date: formatDateToDDMMYYYY(item.App1_Date),
        App2_Date: formatDateToDDMMYYYY(item.App2_Date),
        App3_Date: formatDateToDDMMYYYY(item.App3_Date),
        TRF_DATE: formatDateToDDMMYYYY(item.TRF_DATE),
        aas: getMonthCode(item.Acnt_Date), // Month column
      };
    });

    console.log(filteredData,'filteredData')
  
    // ✅ Use simple columns (NO Cell property now)
    const columnsForExport = [
      { Header: "Acnt ID", accessor: "acnt_id" },
      { Header: "Book Code", accessor: "Book_Code" },
      { Header: "Vendor Code", accessor: "Party_Code" },
      { Header: "Location Code", accessor: "loc_code" },
      { Header: "Vch Date", accessor: "Acnt_Date" },
      { Header: "Month", accessor: "aas" },
      { Header: "Vch No", accessor: "Acnt_No" },
      { Header: "Vch Type", accessor: "vch_type" },
      { Header: "Payment Type", accessor: "Pymt_type" },
      { Header: "Vendor", accessor: "Party_Name" },
      { Header: "Branch", accessor: "Location" },
      { Header: "Amount", accessor: "Post_Amt" },
      { Header: "Created By", accessor: "USER_NAME_" },
      { Header: "Ledger Narration", accessor: "Ledg_Narr" },
      { Header: "Account No1", accessor: "Ac_No1" },
      { Header: "IFSC Code", accessor: "Ifsc_Code1" },
      { Header: "Bank Narration", accessor: "BANK_NARR" },
      { Header: "Approver 1", accessor: "apr1_name" },
      { Header: "Approver1 Date", accessor: "App1_Date" },
      { Header: "Approver1 Remark", accessor: "App1_Rem" },
      { Header: "Approver 2", accessor: "apr2_name" },
      { Header: "Approver2 Date", accessor: "App2_Date" },
      { Header: "Approver2 Remark", accessor: "App2_Rem" },
      { Header: "Approver 3", accessor: "apr3_name" },
      { Header: "Approver3 Date", accessor: "App3_Date" },
      { Header: "Approver3 Remark", accessor: "App3_Rem" },
      { Header: "Status", accessor: "STATUS" },
      { Header: "UTR", accessor: "UTR" },
      { Header: "Bank Response", accessor: "BANK_RESPONSE" },
      { Header: "Account No", accessor: "ACCOUNT_No" },
      { Header: "IFSC", accessor: "IFSC" },
      { Header: "Dated", accessor: "TRF_DATE" },
      { Header: "Trf Amt", accessor: "TRF_AMT" },
    ];
  
    handleExcelDownload(columnsForExport, filteredData);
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

  const toggleRowSelection = (rowId, rowData) => {
    if (!setSelectedRows) return;
    if (rowData.Is_Hold === 1) {
      return;
    }
    if (onlyOnecheck) {
      setSelectedRows([{ id: rowId, rowData }]);
    } else {
      const isSelected = selectedRows.some((row) => row.id === rowId);
      if (isSelected) {
        setSelectedRows(selectedRows.filter((row) => row.id !== rowId));
      } else {
        const isSelected1 = rowData.status_appr == null ? 1 : 0;
        if (isSelected1) {
          setSelectedRows([...selectedRows, { id: rowId, rowData }]);
        }
      }
    }
  };

  const toggleSelectAll = () => {
    if (!setSelectedRows) return;

    const newSelectedRows = selectAll
      ? []
      : filteredData
          .filter((row) => row.status_appr === null && row.Is_Hold !== 1)
          .map((row) => ({ id: row[selectValue], rowData: row }));

    setSelectedRows(newSelectedRows);
    setSelectAll(!selectAll);
  };

  const handleRowClickInternal = (rowId, rowData) => {
    toggleRowSelection(rowId, rowData);
    setisSelectedselect([{ id: rowId, rowData }]);
    onRowClick?.(rowId, rowData);
  };

  const onRowDblClick = (rowId, rowData) => {
    if (setSelectedRows) {
      setSelectedRows([{ id: rowId, rowData }]);
    }
    onRowDoubleClick?.(rowId, rowData);
  };


  useEffect(() => {
    if (setSelectedRows) {
      setSelectedRows([]);   // Unselect all rows
    }
    setSelectAll(false);     // Reset "Select All"
  }, [columnFilters]);

  
  return (
    <div className="p-0">
      <div className="h-12 px-4 mt-2">
        <div className="flex items-center gap-2">
          <SmallTitle text={title} />
          <div className="flex gap-2 mt-0">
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
            <Button
              onClick={() => {
                setGlobalFilter("");
                setColumnFilters({});
                setActiveFilter(null);
              }}
              className="hidden md:block w-[126px]"
              size={"sm"}
              variant={"save"}
            >
              Reset Filters
            </Button>
            <input
              className="border border-grey px-1.5 w-52 text-black dark:text-white py-1.5 dark:bg-input rounded text-sm shadow-xl focus:outline-none focus:ring ease-linear transition-all duration-150"
              type="text"
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search..."
            />
          </div>
        </div>
      </div>

      <div
        ref={tableContainerRef}
        className={`relative overflow-y-auto ${height ? height : "h-[400px]"}`}
        style={{ height: height || "400px" }}
      >
        <table {...getTableProps()} className="">
          {enableColumnFilters && filterPosition === "FilterData" && (
            <thead className="sticky top-0 z-[10px] bg-gray-100 dark:bg-dark-200 bg-[#e3f2fd] dark:bg-aaa">
              <tr>
                {ischeckbox && <th className="border px-2 py-2"></th>}
                {headerGroups[0].headers.map((column) => {
                  const accessor = column.id;
                  const isNumericFilter =
                    numericFilterColumns.includes(accessor);
                  const uniqueValues = getUniqueValues(accessor);

                  return (
                    <th
                      key={accessor}
                      className={`border px-2 py-2 ${size || "text-xs"}`}
                    >
                      <div className="relative">
                        {isNumericFilter ? (
                          <div className="flex gap-1">
                            <select
                              className="w-[50px] text-xs border rounded bg-white dark:bg-input px-1 py-1"
                              value={
                                columnFilters[`${accessor}_operator`] || "="
                              }
                              onChange={(e) =>
                                handleFilterChange(
                                  `${accessor}_operator`,
                                  e.target.value
                                )
                              }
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
                              onChange={(e) =>
                                handleFilterChange(accessor, e.target.value)
                              }
                              placeholder="Value"
                            />
                          </div>
                        ) : (
                          <select
                            onChange={(e) =>
                              handleFilterChange(accessor, e.target.value)
                            }
                            value={columnFilters[accessor] || "ALL"}
                            className="w-full text-xs border rounded bg-white dark:bg-input px-1.5 py-1"
                            style={{ lineHeight: "20px" }}
                          >
                            <option value="ALL">{`Filter by ${column.render(
                              "Header"
                            )}`}</option>
                            {uniqueValues.map((value, i) => (
                              <option
                                key={i}
                                value={value.value}
                                style={{ height: "20px", lineHeight: "20px" }}
                              >
                                {truncateText(String(value.label))}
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

          <thead
            className={`sticky ${
              filterPosition === "FilterData" ? "top-[38px]" : "top-0"
            } z-[10px]  bg-[#E2E8F0] dark:bg-input text-black dark:text-white`}
          >
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr key={headerIndex} {...headerGroup.getHeaderGroupProps()}>
                {ischeckbox && (
                  <th className="border w-10 px-2">
                    <Checkbox
                      checked={selectAll}
                      onChange={toggleSelectAll}
                      disabled={ischeckbox === 1}
                    />
                  </th>
                )}
                {headerGroup.headers.map((column) => {
                  const accessor = column.id;
                  const hasFilter = columnFilters[accessor];
                  const isNumericFilter =
                    numericFilterColumns.includes(accessor);

                  return (
                    <th
                      key={accessor}
                      {...column.getHeaderProps(column.getSortByToggleProps())}
                      className={`border px-2 py-2 whitespace-nowrap ${
                        size || "text-lg"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={
                            column.HeaderAlign === "center"
                              ? "text-center w-full"
                              : column.HeaderAlign === "right"
                              ? "text-right w-full"
                              : "text-left"
                          }
                        >
                          {column.render("Header")}
                        </span>

                        <div className="flex items-center ml-2">
                          {enableColumnFilters &&
                            filterPosition === "header" && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFilterDropdown(accessor);
                                }}
                                className={`ml-1 ${
                                  hasFilter ? "text-blue-500" : "text-gray-400"
                                }`}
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
                              {isNumericFilter ? (
                                <div className="flex gap-1">
                                  <select
                                    className="w-[50px] text-xs border rounded bg-white dark:bg-dark-300 px-1 py-1"
                                    value={
                                      columnFilters[`${accessor}_operator`] ||
                                      "="
                                    }
                                    onChange={(e) =>
                                      handleFilterChange(
                                        `${accessor}_operator`,
                                        e.target.value
                                      )
                                    }
                                  >
                                    <option value="=">=</option>
                                    <option value=">">{">"}</option>
                                    <option value="<">{"<"}</option>
                                    <option value=">=">{">="}</option>
                                    <option value="<=">{"<="}</option>
                                  </select>
                                  <input
                                    type="number"
                                    className="w-[100px]  text-xs border rounded bg-white dark:bg-dark-300 px-1 py-1"
                                    value={columnFilters[accessor] || ""}
                                    onChange={(e) =>
                                      handleFilterChange(
                                        accessor,
                                        e.target.value
                                      )
                                    }
                                    placeholder="Value"
                                  />
                                </div>
                              ) : (
                                <select
                                  className="w-full p-1 text-xs border rounded bg-white dark:bg-dark-300 h-[20px]"
                                  value={columnFilters[accessor] || "ALL"}
                                  onChange={(e) =>
                                    handleFilterChange(accessor, e.target.value)
                                  }
                                >
                                  <option value="ALL">{`All ${column.render(
                                    "Header"
                                  )}`}</option>
                                  {getUniqueValues(accessor).map((value, i) => (
                                    <option
                                      key={i}
                                      value={value}
                                      style={{
                                        height: "20px",
                                        lineHeight: "20px",
                                      }}
                                    >
                                      {truncateText(String(value))}
                                    </option>
                                  ))}
                                </select>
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
            className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10"
          >
            {page.map((row) => {
              prepareRow(row);
              const utd = row.values[selectValue];
              const rowColor = rowColorCondition
                ? rowColorCondition(row.original)
                : null;

              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className={`  
                    cursor-pointer hover:bg-[#9CA3AF] dark:hover:bg-[#9CA3AF]
                    ${
                      isSelectedselect.some((row) => row.id === utd)
                        ? "bg-[#bfdbfe] dark:bg-[#5f679f] hover:bg-[#bfdbfe] dark:hover:bg-[#5f679f]"
                        : "bg-white dark:bg-primary dark:bg-opacity-10 hover:bg-gray-100 dark:hover:bg-dark-200"
                    }
                    ${rowColor ? rowColor : ""}
                  `}
                  style={rowColor ? { backgroundColor: rowColor } : {}}
                  onClick={() => {
                    if (row?.original?.status_khud_ka == null) {
                      handleRowClickInternal(utd, row.original);
                    }
                  }}
                  onDoubleClick={() => onRowDblClick(utd, row.original)}
                >
                  {ischeckbox && (
                    <td className="border px-2 text-center">
                      {row?.original?.status_appr == null ? (
                        <Checkbox
                          checked={selectedRows?.some((row) => row.id === utd)}
                          onChange={() => toggleRowSelection(utd, row.original)}
                        />
                      ) : (
                        row?.status_appr
                      )}
                    </td>
                  )}
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`border px-2 py-[3px] whitespace-nowrap ${
                        cell.column.cellAlign === "right"
                          ? "text-right"
                          : cell.column.cellAlign === "center"
                          ? "text-center"
                          : "text-left"
                      }`}
                    >
                      <div
                        title={cell.value}
                        className={`${size || "text-[13px]"}`}
                      >
                        {typeof cell.value === "string" &&
                        cell.value.length > 40
                          ? truncateText(cell.value)
                          : cell.render("Cell")}
                      </div>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>

        {page.length === 0 && (
          <div className="w-full text-center py-4 text-gray-500 dark:text-gray-400">
            No data available
          </div>
        )}
      </div>
    </div>
  );
};

export default DataTable;
