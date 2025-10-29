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
import SelectSearch from "@/components/atoms/Select";
import {
  faSort,
  faSortUp,
  faSortDown,
} from "@fortawesome/free-solid-svg-icons";
import Ainput from "@/components/atoms/Input";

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
  selectValue,
  height,
  texta,
  selectedRowIds,
  Inputchange,
  selectedRow,
  textab,
  status,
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
    setGlobalFilter,
  } = useTable(
    { columns, data, initialState: { pageSize: data?.length || 100000 } },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const Returnable = [
    { label: "Yes", value: "1" },
    { label: "No", value: "2" },
  ];

  useEffect(() => {
    if (!check) {
      setSelectedRows([]);
    }
  }, [check]);

  useEffect(() => {
    if (selectedRowIds && Array.isArray(selectedRowIds)) {
      setSelectedRows(selectedRowIds);
    }
  }, [selectedRowIds]);

  const toggleRowSelection = (rowId, rowData) => {
    const isRowSelected = selectedRows.some((row) => row.id === rowId);

    if (isRowSelected) {
      const updatedSelection = selectedRows.filter((row) => row.id !== rowId);
      setSelectedRows(updatedSelection);
      setsellectedrowdata(updatedSelection);
    } else {
      const updatedSelection = [...selectedRows, { id: rowId, rowData }];
      setSelectedRows(updatedSelection);
      setsellectedrowdata(updatedSelection);
    }
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]); // Unselect all rows
      setsellectedrowdata([]);
    } else {
      const allRows = data.map((row) => ({
        id: row[selectValue],
        rowData: row,
      }));
      setSelectedRows(allRows); // Select all rows
      setsellectedrowdata(allRows);
    }
    setSelectAll(!selectAll);
  };

  const handleRowClick = (rowId, rowData) => {
    toggleRowSelection(rowId, rowData);
  };

  const { globalFilter } = state;
  const tableRef = useRef(null);
  return (
    <div className="p-1">
      <div className="flex gap-2 mb-2 justify-end">
        <div className="flex gap-x-2">
          <input
            className="border-0 px-1.5 w-52 dark:text-white py-1.5 dark:bg-input w-1/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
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

              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className={`hover:bg-grey cursor-pointer ${
                    selectedRows.includes(utd) ? "bg-gray-200" : ""
                  }`}
                >
                  <td className="border text-left px-2 py-2 border-body-color">
                    {row?.original?.status_khud_ka == null ? (
                      <Checkbox
                        checked={selectedRows.some(
                          (selectedRow) => selectedRow.id === utd
                        )}
                        onChange={() => toggleRowSelection(utd, row.original)}
                        onClick={() => handleRowClick(utd, row.original)}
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
      <div className="p-2 flex gap-2">
        {status === "2" &&(<Checkbox
          checked={selectAll}
          onChange={toggleSelectAll}
          className="mt-5"
        ></Checkbox>)}
        {status === "2" && (
          <Button variant={"update"} onClick={handleapprove} className="mt-5">
            {texta}
          </Button>
        )}
        {status === "1" && selectedRow?.Returnable == "1" && (
          <Button variant={"update"} onClick={handleapprove} className="mt-5">
            {textab}
          </Button>
        )}

        {status === "2" && (
          <>
            <div className="ml-2 w-64">
              <Ainput
                title="Issued Date"
                type="date"
                name="IssuedDate"
                value={selectedRow?.IssuedDate}
                handleInputChange={Inputchange}
                disabled={status === "1"}
              />
            </div>
            <div className="ml-2 w-64">
              <SelectSearch
                title="Returnable"
                options={Returnable}
                name="Returnable"
                selectedValue={selectedRow?.Returnable?.toString()}
                handleInputChange={Inputchange}
                disabled={status === "1"}
              />
            </div>
          </>
        )}

        {status == "1" && selectedRow?.Returnable == "1" && (
          <>
            <div className="ml-2 w-64">
              <Ainput
                title="Revoke Reason"
                type="text"
                name="Revoke_Reason"
                value={selectedRow?.Revoke_Reason}
                handleInputChange={Inputchange}
              />
            </div>
            <div className="ml-2 w-64">
              <Ainput
                title="Revoke Date"
                type="date"
                name="RevokeDate"
                value={selectedRow?.RevokeDate}
                handleInputChange={Inputchange}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DataTable;
