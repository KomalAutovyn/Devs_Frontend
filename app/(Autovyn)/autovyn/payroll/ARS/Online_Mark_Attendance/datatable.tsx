import React, { useEffect, useRef, useState } from "react";
import { useTable, useGlobalFilter, usePagination } from "react-table";

const MAX_CONTENT_LENGTH = 50;

const truncateText = (text) =>
  text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;

const DataTable = ({
  columns,
  data,
  onRowDoubleClick,
  selectedRow,
  globalFilter,
}) => {
  const tableRef = useRef(null);
  const [selectedRowIndex, setSelectedRowIndex] = useState(0);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    rows, // All filtered rows
    setGlobalFilter, // Function to set global filter value
    state,
  } = useTable(
    {
      columns,
      data,
      initialState: { globalFilter, pageSize: data?.length || 50 },
    },
    useGlobalFilter,
    usePagination
  );

  useEffect(() => {
    setGlobalFilter(globalFilter);
  }, [globalFilter, setGlobalFilter])


  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setSelectedRowIndex((prevIndex) =>
        Math.min(prevIndex + 1, rows.length - 1)
      );
    } else if (e.key === "ArrowUp") {
      setSelectedRowIndex((prevIndex) => Math.max(prevIndex - 1, 0));
    }
  };

  useEffect(() => {
    const selectedRow = tableRef.current?.querySelector(
      `tr[data-row-index="${selectedRowIndex}"]`
    );
    if (selectedRow) {
      selectedRow.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  }, [selectedRowIndex]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const [Click, setClick] = useState(null)
  const onRowCLick=(row) =>{
    setClick(row.UTD)
  }
   return (
    <div className="p-2">
      <div className="overflow-x-auto h-[880px]" ref={tableRef}>
        <table
          {...getTableProps()}
          className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg"
        >
          <thead
            className="sticky top-0 z-10 bg-white dark:bg-input text-black dark:text-white border-b border-body-color h-8"
          >
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    {...column.getHeaderProps()}
                    className="border px-2 py-3 text-left text-xs whitespace-nowrap"
                  >
                    {column.render("Header")}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody
            {...getTableBodyProps()}
            className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10 text-black dark:text-white"
          >
            {rows.map((row,index) => {
              prepareRow(row);

              const isSelectedRow = selectedRow?.id === row.original.id;

              return (
                <tr
                style={{
                  backgroundColor: row.original.MAN_REJ == 'Y' ? 'red' : '',
                  color: row.original.MAN_REJ == 'Y' ? 'white' : '',
                }}
                  {...row.getRowProps()}
                  data-row-index={index}
                  className={`hover:bg-grey dark:font-medium cursor-pointer ${Click===row.original.UTD ?'bg-primary bg-opacity-15 dark:bg-grey':''}`}
                  onClick={()=>onRowCLick(row.original)}
                  onDoubleClick={() => {
                    setClick(row.original.UTD)
                    onRowDoubleClick(row.original)}}

                >
                  {row.cells.map((cell) => (
                    <td
                      {...cell.getCellProps()}
                      className={`border px-2 py-1 text-ellipsis whitespace-nowrap ${
                        cell.column.align === "right"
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
