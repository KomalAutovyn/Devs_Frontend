// import React, { useEffect, useRef, useState } from "react";
// import { useTable, useGlobalFilter, usePagination } from "react-table";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "antd";
// import { FaCheck } from "react-icons/fa";
// import { DownloadTableExcel } from "react-export-table-to-excel";

// const MAX_CONTENT_LENGTH = 50; // Set your desired maximum content length

// const truncateText = (text) => {
//   return text.length > MAX_CONTENT_LENGTH
//     ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
//     : text;
// };

// const DataTable1 = ({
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
//   textr,
//   status,
//   showRejectButton,
// }) => {
//   const [selectedRows, setSelectedRows] = useState([]);

//   const {
//     getTableProps,
//     getTableBodyProps,
//     headerGroups,
//     prepareRow,
//     page,
//     state,
//     setGlobalFilter,
//   } = useTable(
//     { columns, data, initialState: { pageSize: data?.length || 50 } },
//     useGlobalFilter,
//     usePagination
//   );

//   useEffect(() => {
//     if (!check) {
//       setSelectedRows([]);
//     }
//   }, [check]);


//   useEffect(() => {
//     if (showRejectButton && data.length === 1) {
//       const singleRow = data[0]; // Get the only row in the data
//       setSelectedRows([{ id: singleRow[selectValue], rowData: singleRow }]);
//       setsellectedrowdata([{ id: singleRow[selectValue], rowData: singleRow }]);
//     }
//   }, [showRejectButton, data, selectValue, setsellectedrowdata]);

//   const toggleRowSelection = (rowId, rowData) => {
//     if (showRejectButton) {
//       return;
//     }
//     if (selectedRows.some((row) => row.id === rowId)) {
//       setSelectedRows([]);
//       setsellectedrowdata([]);
//     } else {
//       // Clear any previous selection and select the new row
//       setSelectedRows([{ id: rowId, rowData }]);
//       setsellectedrowdata([{ id: rowId, rowData }]);
//     }
//   };
  


//   const handleRowClick = (rowId, rowData) => {
//     toggleRowSelection(rowId, rowData);
//   };

//   const { globalFilter } = state;
//   const tableRef = useRef(null);
//   return (
//     <div className="p-1">
//       <div className="flex  justify-end ">
//         <div className="flex gap-2 mb-2">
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

//       <div className="overflow-y-scroll " style={{ height: height }}>
//         <table
//           {...getTableProps()}
//           ref={tableRef}
//           className="table-auto  w-full uppercase text-xs font-bold shadow rounded-lg p-2 "
//         >
//           <thead
//             className="border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
//             style={{ borderRadius: "5px" }}
//           >
//             <tr>
//               <th className="border w-10 px-2">
//                 {" "}
//                 <FaCheck />
//               </th>
//               {headerGroups.map((headerGroup, headerIndex) => (
//                 <React.Fragment key={headerIndex}>
//                   {headerGroup.headers.map((column) => (
//                     <th
//                       key={column}
//                       {...column.getHeaderProps()}
//                       className=" border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap "
//                     >
//                       <span>{column.render("Header")}</span>
//                     </th>
//                   ))}
//                 </React.Fragment>
//               ))}
//             </tr>
//           </thead>

//           <tbody
//             {...getTableBodyProps()}
//             className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"
//           >
//             {page.map((row) => {
//               prepareRow(row);
//               const utd = row.values[selectValue];
//               return (
//                 <tr
//                   key={row.id}
//                   {...row.getRowProps()}
//                   className={`hover:bg-grey cursor-pointer ${
//                     selectedRows.some((row) => row.id === utd)
//                       ? "bg-gray-200"
//                       : ""
//                   }`}
//                   onClick={() => handleRowClick(utd, row.original)}
//                   onDoubleClick={() => onRowDoubleClick(row.original)}
//                 >
//                   <td className="border text-left px-2 border-body-color">
//                     {row?.original?.checked == null ? (
//                       <Checkbox
//                         checked={selectedRows.some((row) => row.id === utd)}
//                         onChange={() => toggleRowSelection(utd, row.original)}
//                       />
//                     ) : (
//                       row?.checked
//                     )}
//                   </td>
//                   {row.cells.map((cell) => (
//                     <td
//                       key={cell.column.id}
//                       {...cell.getCellProps()}
//                       className={`border  text-left   border-body-color px-2 py-2   text-ellipsis whitespace-nowrap  ${
//                         cell.column.align === "right"
//                           ? "text-right"
//                           : cell.column.align === "center"
//                           ? "text-center"
//                           : "text-left"
//                       }`}
//                     >
//                       <div title={cell.render("Cell")} className="text-xs ">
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
//       {status == 1 && (
//         <div className="p-2 flex gap-2">
//           {/* <Checkbox checked={selectAll} onChange={toggleSelectAll}></Checkbox> */}
          
//           {!showRejectButton && (
//             <Button variant={"update"} onClick={handleapprove}>
//             {texta}
//           </Button>
//           )}

//           {showRejectButton && ( // Conditionally render the reject button based on the prop
//             <Button variant={"print"} onClick={handlereject}>
//               De-Allot Chassis
//             </Button>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default DataTable1;









import React, { useEffect, useRef, useState } from "react";
import { useTable, useGlobalFilter, usePagination } from "react-table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "antd";
import { FaCheck } from "react-icons/fa";
import { DownloadTableExcel } from "react-export-table-to-excel";

const MAX_CONTENT_LENGTH = 50;

const truncateText = (text) => {
  return text?.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};

const DataTable1 = ({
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
  textr,
  status,
  showRejectButton,
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const tableRef = useRef(null);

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
      data, 
      initialState: { pageSize: data?.length || 50 } 
    },
    useGlobalFilter,
    usePagination
  );

  useEffect(() => {
    if (!check) {
      setSelectedRows([]);
    }
  }, [check]);

  useEffect(() => {
    if (showRejectButton && data.length === 1) {
      const singleRow = data[0];
      setSelectedRows([{ id: singleRow[selectValue], rowData: singleRow }]);
      setsellectedrowdata([{ id: singleRow[selectValue], rowData: singleRow }]);
    }
  }, [showRejectButton, data, selectValue, setsellectedrowdata]);

  const toggleRowSelection = (rowId, rowData) => {
    if (showRejectButton) return;
    
    if (selectedRows.some((row) => row.id === rowId)) {
      setSelectedRows([]);
      setsellectedrowdata([]);
    } else {
      setSelectedRows([{ id: rowId, rowData }]);
      setsellectedrowdata([{ id: rowId, rowData }]);
    }
  };

  const handleRowClick = (rowId, rowData) => {
    toggleRowSelection(rowId, rowData);
  };

  const { globalFilter } = state;

  return (
    <div className="p-1">
      <div className="flex justify-end">
        <div className="flex gap-2 mb-2">
          <DownloadTableExcel
            filename="data_export"
            sheet="Sheet1"
            currentTableRef={tableRef.current}
          >
            <Button className="hidden md:block" variant={"print"}>
              Export to Excel
            </Button>
          </DownloadTableExcel>
          <input
            className="border-0 px-1.5 w-52 dark:text-white py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring transition-all duration-150"
            type="text"
            value={globalFilter || ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search..."
          />
        </div>
      </div>

      <div className="overflow-y-scroll" style={{ height }}>
        <table
          {...getTableProps()}
          ref={tableRef}
          className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2"
        >
          <thead className="border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white">
            <tr>
              <th className="border w-10 px-2 text-center">
                <FaCheck />
              </th>
              {headerGroups.map((headerGroup) => (
                <React.Fragment key={headerGroup.id}>
                  {headerGroup.headers.map((column) => (
                    <th
                      key={column.id}
                      {...column.getHeaderProps()}
                      className={`
                        border px-2 py-3 text-xs
                        ${column.headerAlign === 'right' ? 'text-right' : ''}
                        ${column.headerAlign === 'center' ? 'text-center' : ''}
                        ${(!column.headerAlign || column.headerAlign === 'left') ? 'text-left' : ''}
                      `}
                    >
                      {column.render("Header")}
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
                    selectedRows.some((row) => row.id === utd) ? 'bg-gray-200' : ''
                  }`}
                  onClick={() => handleRowClick(utd, row.original)}
                  onDoubleClick={() => onRowDoubleClick(row.original)}
                >
                  <td className="border px-2 border-body-color text-center">
                    {row?.original?.checked == null ? (
                      <Checkbox
                        checked={selectedRows.some((row) => row.id === utd)}
                        onChange={() => toggleRowSelection(utd, row.original)}
                      />
                    ) : (
                      row?.checked
                    )}
                  </td>
                  {row.cells.map((cell) => (
                    <td
                      key={cell.column.id}
                      {...cell.getCellProps()}
                      className={`
                        border px-2 py-2 border-body-color text-xs
                        ${cell.column.align === 'right' ? 'text-right' : ''}
                        ${cell.column.align === 'center' ? 'text-center' : ''}
                        ${(!cell.column.align || cell.column.align === 'left') ? 'text-left' : ''}
                      `}
                    >
                      <div 
                        title={cell.render("Cell")} 
                        className="text-ellipsis whitespace-nowrap"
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

      {status == 1 && (
        <div className="p-2 flex gap-2">
          {!showRejectButton && (
            <Button variant={"update"} onClick={handleapprove}>
              {texta}
            </Button>
          )}

          {showRejectButton && (
            <Button variant={"print"} onClick={handlereject}>
              De-Allot Chassis
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default DataTable1;
