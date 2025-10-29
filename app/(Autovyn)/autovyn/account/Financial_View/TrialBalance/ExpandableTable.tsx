// import React, { useState, useRef } from "react";
// import { FaChevronDown, FaChevronRight } from "react-icons/fa";
// import axios from "axios";
// import { CgSpinner } from "react-icons/cg";
// import { Button } from "@/components/ui/button"; // Assuming you have same Button component
// import useExcelDownload from "@/app/hooks/excel-download";// Same hook you used in 2nd table

// const ExpandableTable = ({ data, dashbord, selectedValues, setIsClicked, user }) => {
//   const [expandedGroups, setExpandedGroups] = useState({});
//   const [childData, setChildData] = useState({});

//   // For color mapping by parent group
//   const [groupColors, setGroupColors] = useState({});
//   const colorPalette = [
//     "rgb(255, 255, 200)", // light yellow
//     "rgb(200, 255, 200)", // light green
//     "rgb(255, 200, 200)", // light red
//     "rgb(200, 200, 255)", // light blue
//     "rgb(230, 200, 255)", // light purple
//   ];

//   const getGroupColor = (group_code) => {
//     if (!groupColors[group_code]) {
//       const nextColor = colorPalette[Object.keys(groupColors).length % colorPalette.length];
//       setGroupColors((prev) => ({ ...prev, [group_code]: nextColor }));
//       return nextColor;
//     }
//     return groupColors[group_code];
//   };

//   const handleRowClick = async (group_code) => {
//     setExpandedGroups((prev) => ({
//       ...prev,
//       [group_code]: !prev[group_code], // Toggle expansion
//     }));

//     if (!childData[group_code]) {
//       try {
//         setIsClicked(true);
//         const response = await axios.post(
//           `${process.env.NEXT_PUBLIC_URL}/accounts/get_sub_groups`,
//           {
//             Group_Code: group_code,
//             dateFrom: dashbord.DATE_FROM,
//             dateto: dashbord.DATE_TO,
//             loc_code: selectedValues,
//           },
//           {
//             headers: {
//               compcode: user.Comp_Code,
//             },
//           }
//         );
//         setChildData((prev) => ({
//           ...prev,
//           [group_code]: response.data.data, // Store child rows
//         }));
//         setIsClicked(false);
//       } catch (err) {
//         setIsClicked(false);
//         console.log(err);
//       }
//     }
//   };

//   // ---------------- PAGINATION ----------------
//   const [currentPage, setCurrentPage] = useState(1);
//   const rowsPerPage = 10; // Change as per your need
//   const indexOfLastRow = currentPage * rowsPerPage;
//   const indexOfFirstRow = indexOfLastRow - rowsPerPage;

//   const paginatedData = data?.slice(indexOfFirstRow, indexOfLastRow);

//   const totalPages = Math.ceil((data?.length || 0) / rowsPerPage);

//   const handlePageChange = (page) => {
//     if (page > 0 && page <= totalPages) setCurrentPage(page);
//   };

//   // ---------------- EXPORT TO EXCEL ----------------
//   const { handleExcelDownload, isLoading } = useExcelDownload();
//   const onClickExcelDownload = () => {
//     const allData = data || [];
//     const columns = [
//       { Header: "Group Name", accessor: "group_name" },
//       { Header: "Branch", accessor: "branch" },
//       { Header: "Opening", accessor: "Opening" },
//       { Header: "Debit", accessor: "Debit" },
//       { Header: "Credit", accessor: "Credit" },
//       { Header: "Closing", accessor: "Closing" },
//       { Header: "A/C Type", accessor: "Type" },
//     ];
//     handleExcelDownload(columns, allData);
//   };

//   // ---------------- RENDER ROWS ----------------
//   const renderRows = (groups, level = 0, parentCode = null) => {
//     return groups.map((group) => {
//       const rowColor = parentCode ? getGroupColor(parentCode) : "";

//       return (
//         <React.Fragment key={group.group_code}>
//           <tr
//             onClick={() => {
//               group.Type === "Group" && handleRowClick(group.group_code);
//             }}
//             className={`cursor-pointer hover:bg-primary hover:bg-opacity-20 dark:text-white text-left transition-all duration-200 uppercase whitespace-nowrap text-ellipsis`}
//             style={{ backgroundColor: rowColor }}
//           >
//             <td className="border p-3 font-medium" style={{ paddingLeft: `${level * 20}px` }}>
//               {group.Type === "Group" && (
//                 <>
//                   {expandedGroups[group.group_code] ? (
//                     <FaChevronDown className="inline mr-1" />
//                   ) : (
//                     <FaChevronRight className="inline mr-1" />
//                   )}
//                 </>
//               )}
//               {group.group_name}
//             </td>
//             <td className="border p-3">
//               {typeof user?.branch === "string" ? "MultiLocation" : ` ${user?.branchName}`}
//             </td>
//             <td className="border p-3">{group.Opening.toFixed(2)}</td>
//             <td className="border p-3">{group.Debit.toFixed(2)}</td>
//             <td className="border p-3">{group.Credit.toFixed(2)}</td>
//             <td className="border p-3">{group.Closing.toFixed(2)}</td>
//             <td className="border p-3">{group.Type}</td>
//           </tr>

//           {expandedGroups[group.group_code] && childData[group.group_code] && (
//             renderRows(childData[group.group_code], level + 1, group.group_code)
//           )}
//         </React.Fragment>
//       );
//     });
//   };

//   return (
//     <main className="w-full p-4 bg-gray-100 rounded-lg shadow-lg">
//       <div className="flex justify-between items-center mb-2">
//         {/* Excel Button */}
//         <Button
//           className="w-[150px]"
//           onClick={onClickExcelDownload}
//           size={"sm"}
//           variant={"print"}
//           disabled={isLoading}
//         >
//           {isLoading ? (
//             <CgSpinner className="animate-spin text-xl mx-auto text-white" />
//           ) : (
//             "Export to Excel"
//           )}
//         </Button>

//         {/* Pagination Controls */}
//         <div className="flex gap-2 items-center">
//           <Button size="sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
//             Prev
//           </Button>
//           <span>
//             Page {currentPage} of {totalPages}
//           </span>
//           <Button size="sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
//             Next
//           </Button>
//         </div>
//       </div>

//       <div className="overflow-x-auto">
//         <div className="max-h-[500px] overflow-y-auto border border-gray-300 rounded-lg">
//           <table className="w-full border-collapse bg-white dark:bg-primaryop shadow-lg rounded-lg">
//             <thead className="sticky top-0 bg-blue-500 text-black dark:text-white">
//               <tr className="text-left uppercase whitespace-nowrap text-ellipsis">
//                 <th className="border p-3">Group Name</th>
//                 <th className="border p-3">Branch</th>
//                 <th className="border p-3">Opening</th>
//                 <th className="border p-3">Debit</th>
//                 <th className="border p-3">Credit</th>
//                 <th className="border p-3">Closing</th>
//                 <th className="border p-3">A/C Type</th>
//               </tr>
//             </thead>
//             <tbody>
//               {paginatedData?.length > 0 ? (
//                 renderRows(paginatedData)
//               ) : (
//                 <tr>
//                   <td colSpan="7" className="text-center p-4 text-gray-500">
//                     No data available
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default ExpandableTable;




"use client";
import React, { useRef, useState,useEffect } from "react";
import { useTable, useGlobalFilter, usePagination } from "react-table";
import { CgSpinner } from "react-icons/cg";
import { FaChevronRight, FaChevronDown } from "react-icons/fa";
import axios from "axios";

import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import useExcelDownload from "@/app/hooks/excel-download";

const MAX_CONTENT_LENGTH = 50;

const truncateText = (text) => {
  if (!text) return "";
  return text.length > MAX_CONTENT_LENGTH
    ? text.substring(0, MAX_CONTENT_LENGTH) + "..."
    : text;
};



const getStatusStyles = (Appr_1_Stat, Appr_2_Stat, Appr_3_Stat, fin_appr) => {
  if ((Appr_1_Stat == null || Appr_2_Stat == null || Appr_3_Stat == null) && fin_appr == null) {
    return { backgroundColor: "rgb(255, 255, 200)", color: "black" }; // Light yellow
  } else if (fin_appr == 1) {
    return { backgroundColor: "rgb(200, 255, 200)", color: "black" }; // Light green
  } else if (fin_appr == 0) {
    return { backgroundColor: "rgb(255, 200, 200)", color: "black" }; // Light red
  }
  return {};
};
const ExpandableTable = ({
  columns,
  data,
  onRowDoubleClick,
  title,
  dashbord,
  setIsClicked,
  setDashboard,
  selectedValues,
  user,
}) => {
  const { getTableProps, headerGroups, state, setGlobalFilter } = useTable(
    { columns, data, initialState: { pageSize: data?.length || 100000 } },
    useGlobalFilter,
    usePagination
  );

  const tableRef = useRef(null);
  const { globalFilter } = state;

  const levelColors = [
    "rgb(255, 255, 200)",
    "rgb(200, 255, 200)",
    "rgb(255, 200, 200)",
    "rgb(200, 200, 255)",
    "rgb(230, 200, 255)",
  ];

  const [expandedGroups, setExpandedGroups] = useState({});
  const [childData, setChildData] = useState({});
  const [selectedRow, setSelectedRow] = useState(null);
  const [groupStack, setGroupStack] = useState([]);
  const [currentData, setCurrentData] = useState(data);
  const { handleExcelDownload, isLoading } = useExcelDownload();

  useEffect(() => {
    if (data?.length > 0) {
      setCurrentData(data);
      setSelectedRow(null);
      setGroupStack([]);
    }
  }, [data]);

  const fetchSubGroups = async (group_code) => {
    try {
      setIsClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/accounts/get_sub_groups`,
        {
          Group_Code: group_code,
          dateFrom: dashbord.DATE_FROM,
          dateto: dashbord.DATE_TO,
          loc_code: selectedValues,
        },
        { headers: { compcode: user.Comp_Code, name: user.name } }
      );
      setCurrentData(response.data.data || []);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const handleDoubleClick = (row) => {
    console.log(row,"row")
    if (row?.Type === "Group") {
      setGroupStack((prev) => [...prev, row.group_code]);
      fetchSubGroups(row.group_code);
    }
  };

  const handleBack = () => {
    if (groupStack.length > 0) {
      const newStack = [...groupStack];
      newStack.pop();
      setGroupStack(newStack);

      if (newStack.length === 0) {
        setCurrentData(data);
      } else {
        fetchSubGroups(newStack[newStack.length - 1]);
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter" && e.shiftKey && selectedRow?.Type === "Group") {
        handleRowClick(selectedRow.group_code);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedRow, expandedGroups, childData]);

  const handleRowClick = async (group_code) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [group_code]: !prev[group_code],
    }));

    if (!childData[group_code]) {
      try {
        setIsClicked(true);
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/accounts/get_sub_groups`,
          {
            Group_Code: group_code,
            dateFrom: dashbord.DATE_FROM,
            dateto: dashbord.DATE_TO,
            loc_code: selectedValues,
          },
          { headers: { compcode: user.Comp_Code } }
        );
        setChildData((prev) => ({
          ...prev,
          [group_code]: response.data.data,
        }));
      } catch (err) {
        console.log(err);
      } finally {
        setIsClicked(false);
      }
    }
  };

  const renderRows = (rows, level = 0) => {
    return rows.map((row) => {
      const { group_code, Type } = row;
      const backgroundColor = levelColors[level] || "white";
      const isSelected = selectedRow?.group_code === row.group_code;

      return (
        <React.Fragment key={group_code || row.id}>
          <tr
            onDoubleClick={() => handleDoubleClick(row)}
            style={{ backgroundColor }}
            
               onClick={() => {
    setSelectedRow(row);   // only highlight/select
    console.log(row, "checking");
  }}
            className={`cursor-pointer ${isSelected ? "bg-black font-bold" : ""}`}
          >
            {columns.map((col, idx) => {
              const cellValue = row[col.accessor];
              return (
                <td key={idx} className="border px-2 py-2 text-xs">
                  {col.accessor === "icon" && Type === "Group" && level === 0 && (
                    <span
                      onClick={() => handleRowClick(group_code)}
                      className="cursor-pointer"
                    >
                      {expandedGroups[group_code] ? (
                        <FaChevronDown className="inline" />
                      ) : (
                        <FaChevronRight className="inline" />
                      )}
                    </span>
                  )}
                  {col.accessor !== "icon" && (
                    <div className="truncate">{String(cellValue)}</div>
                  )}
                </td>
              );
            })}
          </tr>
          {expandedGroups[group_code] &&
            childData[group_code] &&
            renderRows(childData[group_code], level + 1)}
        </React.Fragment>
      );
    });
  };

  // ✅ Totals calculation (like EJS calculateTotals)
  useEffect(() => {
    const calculateTotals = () => {
      let totalOpening = 0;
      let totalDebit = 0;
      let totalCredit = 0;
      let totalClosing = 0;

      const traverseRows = (rows) => {
        rows.forEach((row) => {
          if (!String(row[columns[0].accessor]).includes('*')) {
            totalOpening += row.Opening || 0;
            totalDebit += row.Debit || 0;
            totalCredit += row.Credit || 0;
            totalClosing += row.Closing || 0;
          }
          if (row.Type === "Group" && expandedGroups[row.group_code] && childData[row.group_code]) {
            traverseRows(childData[row.group_code]);
          }
        });
      };

      traverseRows(currentData);

      const round = (num, decimals = 2) => Number(Number(num).toFixed(decimals));
      setDashboard((prev) => ({
        ...prev,
        Opening: round(totalOpening, 2),
        Debit: round(totalDebit, 2),
        Credit: round(totalCredit, 2),
        Closing: round(totalClosing, 2),
      }));
    };

    calculateTotals();
  }, [currentData, expandedGroups, childData]);

  return (
    <div className="p-1">
      <div className="flex justify-between items-center px-4 py-2 bg-gray-100">
        <SmallTitle text={title} />
        <div className="flex gap-2">
          {groupStack.length > 0 && (
            <Button size="sm" variant="outline" onClick={handleBack}>
              ←
            </Button>
          )}
          <Button
            className="hidden md:block w-[126px]"
            onClick={() => handleExcelDownload(columns, currentData)}
            size="sm"
            variant="print"
            disabled={isLoading}
          >
            {isLoading ? (
              <CgSpinner className="animate-spin text-xl mx-auto text-white" />
            ) : (
              "Export to Excel"
            )}
          </Button>
        </div>
      </div>

      <div className="overflow-y-scroll h-[400px] no-visible-scrollbar mt-2">
        <table {...getTableProps()} ref={tableRef} className="table-auto w-full">
          <thead>
            {headerGroups.map((headerGroup, headerIndex) => (
              <tr key={headerIndex} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    key={column.id}
                    {...column.getHeaderProps()}
                    className="border text-xs text-left px-2 py-3"
                  >
                    {column.render("Header")}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {renderRows(
              dashbord.OpBal
                ? currentData.filter((row) => row.Opening && row.Opening !== 0)
                : currentData
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};



export default ExpandableTable;
