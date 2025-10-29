import React, { useEffect, useRef, useState } from "react";
import {
  useTable,
  useGlobalFilter,
  usePagination,
  useSortBy,
} from "react-table";
import { Checkbox } from "antd";
import { FaCheck } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSort,
  faSortUp,
  faSortDown,
} from "@fortawesome/free-solid-svg-icons";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const MAX_CONTENT_LENGTH = 50;
const truncateText = (text) => {
  return text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const DataTable1 = ({
  check,
  columns,
  data,
  onRowDoubleClick,
  setsellectedrowdata,
  ApprovalRequest,
  AssignAsset,
  selectValue,
  height,
  texta,
  status,
  handleRemark,
  remark,
  globalFilter,
  setGlobalFilter,
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const user = useCurrentUser();

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    state,
    setGlobalFilter: setGlobalFilterFn,
  } = useTable(
    { columns, data, initialState: { pageSize: data?.length || 100000 } },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  useEffect(() => {
    if (!check) {
      setSelectedRows([]);
    }
  }, [check]);

  useEffect(() => {
    setGlobalFilterFn(globalFilter || "");
  }, [globalFilter]);

  const toggleRowSelection = (rowId, rowData) => {
    if (selectedRows.some((row) => row.id === rowId)) {
      const newRows = selectedRows.filter((row) => row.id !== rowId);
      setSelectedRows(newRows);
      setsellectedrowdata?.(newRows);
    } else {
      const newRows = [...selectedRows, { id: rowId, rowData }];
      setSelectedRows(newRows);
      setsellectedrowdata?.(newRows);
    }
  };

  const toggleSelectAll = () => {
    const newSelectedRows = selectAll
      ? []
      : data.map((row) => ({ id: row[selectValue], rowData: row }));
    setSelectedRows(newSelectedRows);
    setsellectedrowdata?.(newSelectedRows);
    setSelectAll(!selectAll);
  };

  const handleRowClick = (rowId, rowData) => {
    toggleRowSelection(rowId, rowData);
  };

  const tableRef = useRef(null);

  return (
    <div className="p-1">
      <div className="overflow-x-auto">
        <div className="overflow-y-auto" style={{ height: height }}>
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
                    className={`hover:bg-grey cursor-pointer ${selectedRows.some((r) => r.id === utd) ? "bg-gray-200" : ""}`}
                    onClick={() => handleRowClick(utd, row.original)}
                    onDoubleClick={() => onRowDoubleClick(row.original)}
                  >
                    <td
                      className={`border text-left px-2 border-body-color ${
                        row?.original?.IsApproval == null ? "py-2" : "py-4"
                      }`}
                    >
                      {row?.original?.IsApproval == null ? (
                        <Checkbox
                          checked={selectedRows.some((r) => r.id === utd)}
                          onChange={() => toggleRowSelection(utd, row.original)}
                        />
                      ) : (
                        row?.IsApproval
                      )}
                    </td>
                    {row.cells.map((cell) => (
                      <td
                        key={cell.column.id}
                        {...cell.getCellProps()}
                        className={`border text-left border-body-color px-2 py-1 text-ellipsis whitespace-nowrap ${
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
      </div>
    </div>
  );
};

export default DataTable1;
