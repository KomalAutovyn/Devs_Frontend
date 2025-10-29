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
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSort,
  faSortUp,
  faSortDown,
} from "@fortawesome/free-solid-svg-icons";
import { useToast } from "@/components/ui/use-toast";
import Swal from "sweetalert2";


function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      container: "side-alert-container",
      popup: `side-alert-${type}`,
      title: "side-alert-title",
      icon: "side-alert-icon",
    },
  });

  Toast.fire({
    icon: type,
    title: message,
  });
}

const DataTable = ({
  columns,
  data,
  setsellectedrowdata,
  handleapprove,
  selectValue,
  height,
  texta,
  selectedRowIds, // Previously selected rows passed as prop
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const { toast } = useToast();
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

  const handleIssueQtyChange = (e, rowId) => {
    const updatedQty = e.target.value;
    const qty = selectedRows.filter((row) =>
      row.UTD === rowId);
    if (updatedQty > qty[0]?.qty) {
      toast({
        title: `Issue Quantity cannot be greater then Quantity`,
        variant: "destructive",
      });
      return
    }
    const updatedRows = selectedRows.map((row) =>
      row.UTD === rowId ? { ...row, issue_qty: updatedQty } : row
    );
    setSelectedRows(updatedRows);
    setsellectedrowdata(updatedRows); // Update parent component's state
  };

  // Restore selected rows on re-render
  useEffect(() => {
    if (selectedRowIds && Array.isArray(selectedRowIds)) {
      const selectedRowIdsSet = new Set(selectedRowIds.map((row) => row.UTD)); // Create a set of UTDs to check for selection

      const updatedSelection = data.map((row) => {
        const isSelected = selectedRowIdsSet.has(row[selectValue]);
        if (isSelected) {
          const selectedRow = selectedRowIds.find(
            (selected) => selected.UTD === row[selectValue]
          );
          return {
            ...row,
            issue_qty: selectedRow.issue_qty || "", // Restore issue_qty
            check: true, // Mark as selected
          };
        }
        return { ...row, check: false }; // Ensure unselected rows are not marked
      });

      setSelectedRows(updatedSelection.filter((row) => row.check)); // Set only selected rows
      setsellectedrowdata(updatedSelection); // Update selected rows in parent component
    }
  }, [selectedRowIds, data, selectValue]);

  const toggleRowSelection = (rowId, rowData) => {
    const isRowSelected = selectedRows.some((row) => row.UTD === rowId);
    const updatedRowData = {
      ...rowData,
      check: !isRowSelected, // Toggle check status
    };
    const updatedSelection = isRowSelected
      ? selectedRows.filter((row) => row.UTD !== rowId)
      : [...selectedRows, updatedRowData];
    setSelectedRows(updatedSelection);
    setsellectedrowdata(updatedSelection); // Save selected rows to parent component
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
      setsellectedrowdata([]);
    } else {
      const allRows = data.map((row) => ({
        ...row,
        check: true, // Mark all rows as selected
      }));
      setSelectedRows(allRows);
      setsellectedrowdata(allRows); // Save all selected rows to parent component
    }
    setSelectAll(!selectAll);
  };

  const { globalFilter } = state;
  const tableRef = useRef(null);

  return (
    <div className="p-1">
      <div className="flex gap-2 mb-2 justify-end">
        <input
          className="border-0 px-1.5 w-52 dark:text-white py-1.5 dark:bg-input rounded text-sm shadow"
          type="text"
          value={globalFilter || ""}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search..."
        />
      </div>

      <div className="overflow-y-scroll" style={{ height: height }}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto w-full text-xs font-bold shadow rounded-lg"
        >
          <thead className="sticky top-0 z-1 border-b bg-white dark:bg-primary dark:bg-opacity-10">
            <tr>
              <th className="border w-10 px-2">
                <FaCheck />
              </th>
              {headerGroups.map((headerGroup) => (
                <React.Fragment key={headerGroup.id}>
                  {headerGroup.headers.map((column) => (
                    <th
                      key={column.id}
                      {...column.getHeaderProps(column.getSortByToggleProps())}
                      className="border px-2 py-3"
                    >
                      {column.render("Header")}
                      <FontAwesomeIcon
                        icon={
                          column.isSortedDesc
                            ? faSortDown
                            : column.isSorted
                              ? faSortUp
                              : faSort
                        }
                        className="ml-1"
                      />
                    </th>
                  ))}
                </React.Fragment>
              ))}
            </tr>
          </thead>
          <tbody {...getTableBodyProps()} className="bg-white dark:bg-input">
            {page.map((row) => {
              prepareRow(row);
              const utd = row.values[selectValue];
              return (
                <tr
                  key={row.id}
                  {...row.getRowProps()}
                  className={`${selectedRows.some((r) => r.UTD === utd) ? "bg-gray-200" : ""
                    }`}
                >
                  <td className="border px-2 py-2">
                    <Checkbox
                      checked={selectedRows.some((r) => r.UTD === utd)}
                      onChange={() => toggleRowSelection(utd, row.original)}
                    />
                  </td>
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className="border px-2 py-2"
                    >
                      {cell.column.id === "issue_qty" ? (
                        <input
                          type="number"
                          value={
                            selectedRows.find((r) => r.UTD === utd)
                              ?.issue_qty || ""
                          }

                          disabled={row.values.flag}
                          onChange={(e) =>
                            handleIssueQtyChange(e, row.values[selectValue])
                          }
                          className="flex h-7 w-full  rounded-md dark:bg-dark bg-off px-3 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        // Disable the input if flag is 1
                        />
                      ) : (
                        <div
                          title={cell.render("Cell")}
                          className="text-xs font-semibold"
                        >
                          {cell.render("Cell")}
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="p-2 flex gap-2">
        <Checkbox checked={selectAll} onChange={toggleSelectAll} />
        <Button variant="update" onClick={handleapprove}>
          {texta}
        </Button>
      </div>
    </div>
  );
};

export default DataTable;
