import React, { useEffect, useRef, useState } from "react";
import {
  useTable,
  useGlobalFilter,
  usePagination,
  useSortBy,
} from "react-table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "antd";
import { FaCheck } from "react-icons/fa";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSort,
  faSortUp,
  faSortDown,
} from "@fortawesome/free-solid-svg-icons";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import Fselect from "@/components/atoms/Fselect";
import useExcelDownload from "@/app/hooks/excel-download";
import { CgSpinner } from "react-icons/cg";

const monthsArray = [
  { label: "Apr", value: "Apr" },
  { label: "May", value: "May" },
  { label: "Jun", value: "Jun" },
  { label: "Jul", value: "Jul" },
  { label: "Aug", value: "Aug" },
  { label: "Sep", value: "Sep" },
  { label: "Oct", value: "Oct" },
  { label: "Nov", value: "Nov" },
  { label: "Dec", value: "Dec" },
  { label: "Jan", value: "Jan" },
  { label: "Feb", value: "Feb" },
  { label: "Mar", value: "Mar" },
];

const YearArray = [
  { label: "2024", value: "2024" },
  { label: "2025", value: "2025" },
  { label: "2026", value: "2026" },
  { label: "2027", value: "2027" },
];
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
  status,
  handleRemark,
  remark,
  cc,
  handlecc,
  handlesubject,
  subject,
  handleyear,
  year,
  Financeroption,
  handlefinancer,
  financer,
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
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 30 }, // Adjust page size as needed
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
  // const onclickExceldownload = () => {
  //   const filteredData = page.map((row) => {
  //     let rowData = {};
  //     columns.forEach((col) => {
  //       const accessor = col.accessor;
  //       if (accessor) {
  //         const value = row.original[accessor];
  //         // If column has exportValue, use it
  //         rowData[accessor] = col.exportValue ? col.exportValue(value) : value;
  //       }
  //     });
  //     return rowData;
  //   });

  //   handleExcelDownload(columns, filteredData);
  // };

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

    // ✅ Format filteredData
    const filteredData = page.map((row) => {
      const item = row.original;

      return {
        ...item,
        INV_Date: formatDateToDDMMYYYY(item.INV_Date),

        // overwrite fields to "Yes" or ""
        vechical_invoice: item.vechical_invoice ? "Yes" : "No",
        insurance_policy: item.insurance_policy ? "Yes" : "No",
        Rto_Copy: item.Rto_Copy ? "Yes" : "No",

        // format Emaildate with date + time
        Emaildate: item.Emaildate
          ? (() => {
              const date = new Date(item.Emaildate);
              if (isNaN(date)) return "";
              return `${("0" + date.getDate()).slice(-2)}-${(
                "0" +
                (date.getMonth() + 1)
              ).slice(-2)}-${date.getFullYear()} ${(
                "0" + date.getHours()
              ).slice(-2)}:${("0" + date.getMinutes()).slice(-2)}`;
            })()
          : "",
      };
    });

    const columnsForExport = [
      { Header: "SrNo.", accessor: "TRAN_ID" },
      { Header: "Model", accessor: "Model_Group" },
      { Header: "Invoice", accessor: "DMS_Inv" },
      { Header: "Invoice Date", accessor: "INV_Date" },
      { Header: "Customer Name", accessor: "Ledg_Name" },
      { Header: "Financier", accessor: "Financer_name" },
      { Header: "Financier Branch", accessor: "fin_branch" },
      { Header: "Dealer Location", accessor: "branch" },
      { Header: "Invoice Copy", accessor: "vechical_invoice" },
      { Header: "Insurance Copy", accessor: "insurance_policy" },
      { Header: "RTO Copy", accessor: "Rto_Copy" },
      { Header: "Mail Send Date", accessor: "Emaildate" },
    ];

    handleExcelDownload(columnsForExport, filteredData);
  };

  const onclickExceldownload2 = () => {
    const formatDateToDDMMYYYY = (dateInput) => {
      if (!dateInput) return "";
      const date = new Date(dateInput);
      if (isNaN(date)) return "";
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      return `${day}-${month}-${year}`;
    };

    const formatDateTime = (dateInput) => {
      if (!dateInput) return "";
      const date = new Date(dateInput);
      if (isNaN(date)) return "";
      return `${("0" + date.getDate()).slice(-2)}-${(
        "0" +
        (date.getMonth() + 1)
      ).slice(-2)}-${date.getFullYear()} ${("0" + date.getHours()).slice(
        -2
      )}:${("0" + date.getMinutes()).slice(-2)}`;
    };

    // ✅ Format full dataset (not just current page)
    const formattedData = data.map((item) => ({
      ...item,
      INV_Date: formatDateToDDMMYYYY(item.INV_Date),
      vechical_invoice: item.vechical_invoice ? "Yes" : "No",
      insurance_policy: item.insurance_policy ? "Yes" : "No",
      Rto_Copy: item.Rto_Copy ? "Yes" : "No",
      Emaildate: formatDateTime(item.Emaildate),
    }));

    const columnsForExport = [
      { Header: "SrNo.", accessor: "TRAN_ID" },
      { Header: "Model", accessor: "Model_Group" },
      { Header: "Invoice", accessor: "DMS_Inv" },
      { Header: "Invoice Date", accessor: "INV_Date" },
      { Header: "Customer Name", accessor: "Ledg_Name" },
      { Header: "Financier", accessor: "Financer_name" },
      { Header: "Financier Branch", accessor: "fin_branch" },
      { Header: "Dealer Location", accessor: "branch" },
      { Header: "Invoice Copy", accessor: "vechical_invoice" },
      { Header: "Insurance Copy", accessor: "insurance_policy" },
      { Header: "RTO Copy", accessor: "Rto_Copy" },
      { Header: "Mail Send Date", accessor: "Emaildate" },
    ];

    handleExcelDownload(columnsForExport, formattedData);
  };

  return (
    <div className="p-1">
      <div className="flex gap-2 mb-2 justify-end">
        <div className="flex gap-2 mt-0">
          {!isFilterApplied ? (
            <>
              <Button
                className="hidden md:block w-[126px]"
                onClick={onclickExceldownload2}
                size={"sm"}
                variant={"print"}
                disabled={isLoading}
                loading={isLoading}
              >
                Export to Excel
              </Button>
            </>
          ) : (
            <Button
              className="hidden md:block w-[126px]"
              onClick={onclickExceldownload}
              size={"sm"}
              variant={"print"}
              disabled={isLoading}
              loading={isLoading}
            >
              Export to Excel
            </Button>
          )}

          <input
            className="border-0 px-1.5 w-52   ring-2 text-black dark:text-white py-1.5 dark:bg-input rounded text-sm shadow-xl focus:outline-none focus:ring ease-linear transition-all duration-150"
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
          <thead
            className="sticky top-0 z-1 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
            style={{ borderRadius: "5px" }}
          >
            <tr>
              <th className="border w-10 px-2">
                <FaCheck />
              </th>
              {headerGroups.map((headerGroup, headerIndex) => (
                <React.Fragment key={headerIndex}>
                  {headerGroup.headers.map((column) => (
                    <th
                      key={column.id}
                      {...column.getHeaderProps(column.getSortByToggleProps())}
                      className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap font-semibold"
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
              const hasCancelled = row.original.is_cancelled !== null;
              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className={`hover:bg-grey cursor-pointer  ${
                    selectedRows.some((row) => row.id === utd)
                      ? "bg-gray-200"
                      : ""
                  } `}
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
                      className={`border text-left border-body-color px-2 py-2 text-ellipsis whitespace-nowrap ${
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
          </strong>{" "}
          ({data.length} items)
        </span>

        <button
          onClick={() => nextPage()}
          disabled={!canNextPage}
          className="px-4 py-2 bg-[#3b82f6] text-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      <div className="p-2 grid grid-cols-12 gap-2 items-end">
        {/* Button */}
        <div className="col-span-1">
          <Button variant="update" onClick={handleapprove} className="mt-2 w-full">
            {texta}
          </Button>
        </div>

        {/* Enter Email ID */}
        <div className="col-span-4">
          <Ainput
            title="Enter Email ID"
            type="text"
            name="remark"
            value={remark}
            handleInputChange={handleRemark}
            className="text-lg font-semibold"
            labelClass="text-md font-bold"
          />
        </div>

        {/* Enter CC */}
        <div className="col-span-4">
          <Ainput
            title="Enter CC"
            type="text"
            name="remark"
            value={cc}
            handleInputChange={handlecc}
            className="text-lg font-semibold"
            labelClass="text-md font-bold"
          />
        </div>
      </div>

      <div className="p-2 grid grid-cols-12 gap-2 items-end">
        {/* Empty space */}
        {/* <div className=" mt-6 font-bold text-xl">&nbsp;</div> */}

        {/* PDD For Label */}
        <div className="col-span-1 mt-8 font-bold text-xl">PDD For -</div>

        {/* Month Field */}
        <div className="col-span-2">
          <SelectSearch
            options={monthsArray}
            title="Month"
            name="remark"
            selectedValue={subject}
            handleInputChange={handlesubject}
            labelClass="text-md font-bold"
          />
        </div>

        {/* Year Field */}
        <div className="col-span-2">
          <SelectSearch
            options={YearArray}
            title="Year"
            name="year"
            selectedValue={year}
            handleInputChange={handleyear}
            labelClass="text-md font-bold"
          />
        </div>

        {/* Financier/HYP Field */}
        <div className="col-span-4">
          <Fselect
            name="ffin_code"
            option={Financeroption}
            handleInputChange={handlefinancer}
            title="Financier/HYP"
            labelClass="text-md font-bold"
            className="mt-1"
            errorMsg={!Financeroption ? "No options Found" : ""}
          />
        </div>
      </div>
    </div>
  );
};

export default DataTable;
