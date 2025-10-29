"use client";
import React, { useRef, useState, useEffect } from "react";
import { useTable, useGlobalFilter, usePagination } from "react-table";
import SmallTitle from "@/components/atoms/smallTitle";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";

const MAX_CONTENT_LENGTH = 50; // Set your desired maximum content length

const truncateText = (text) => {
  return text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const LedgViewTable = ({ columns, initialData, onRowDoubleClick, title }) => {
  const [data, setData] = useState(initialData);
  const [searchQuery, setSearchQuery] = useState("");
  const user = useCurrentUser();
  const tableRef = useRef(null);
  const { formData, setFormData } = useFormData();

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
    usePagination
  );

  const { globalFilter } = state;

  useEffect(() => {
    const fetchData = async () => {
      console.log({
        searchText: searchQuery,
        Loc_Code: user.branch,
      });
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemsView`,
          {
            searchText: searchQuery,
            Loc_Code: user.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        console.log(response);
        setData(response.data.Items || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (user?.Comp_Code) {
      fetchData();
    }
  }, [searchQuery]);

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    // console.log(value)
    setSearchQuery(value);
    setGlobalFilter(value);
    // console.log(searchQuery,'kjhgf')
    // console.log(globalFilter)
  };
  const handleMobileAttdence = async () => {
    window.location.href = `${process.env.NEXT_PUBLIC_URL
      }/Inventory/InventoryItemsExport?compcode=${user?.Comp_Code}&Loc_Code=${user?.branch}`;
  };

  return (
    <div className="p-1">
      <div className="rounded-t dark:bg-opacity-10 px-6">
        <div className="flex items-center">
          <SmallTitle text={title} />
            <div className="flex gap-2 pr-2">
              <Button className="ml-1 text-sm" variant={"print"} onClick={handleMobileAttdence}>
                EXCEL EXPORT
              </Button>
            </div>
          <div className="flex gap-2">
            <input
              className="border-0 px-1.5 w-52 dark:text-white py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
              type="text"
              value={searchQuery}
              onChange={handleSearchInputChange}
              placeholder="Search..."
            />
          </div>
        </div>
      </div>
      <div className="flex mt-1 mb-1 rounded-xl justify-end"></div>
      <div className={`overflow-y-scroll h-[500px]`}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2"
        >
          <thead
            className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white "
            style={{ borderRadius: "5px" }}
          >
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr key={headerIndex} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    key={column.id}
                    {...column.getHeaderProps()}
                    className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap"
                  >
                    <span>{column.render("Header")}</span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody
            {...getTableBodyProps()}
            className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10 rounded-lg"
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

export default LedgViewTable;
