import React, { useState, useEffect, useRef } from "react";
import Eselect from "@/components/atoms/Eselect";
import { EButton } from "@/components/atoms/Ebutton";
import Acheckbox from "@/components/atoms/Checkbox";
import { MdAddChart } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";
const FpTable = ({
  columns,
  columnsShow,
  tableData,
  setTableData,
  constraints,
  disabledProp,
  rows,
  showSr,
  DropDownOp = [],
  Height = 0,
}) => {
  const inputRefs = useRef({});
  const [editIndex, setEditIndex] = useState(null); // For tracking the row being edited

  // Initialize with blank rows
  useEffect(() => {
    if (tableData.length === 0) {
      const initialRows = Array(rows).fill({});
      setTableData(initialRows);
    }
  }, [tableData, setTableData]);

  const handleInputChange = (rowIndex, field, value) => {
    const constraint = constraints[field].type;
    if (constraint === "NUMBER" && isNaN(value)) {
      return;
    }
    const newData = tableData.map((item, index) => {
      if (index === rowIndex) {
        return { ...item, [field]: value || "" };
      }
      return item;
    });
    setTableData(newData);
  };

  const isRowDisabled = (row) => {
    return disabledProp || (row.UTD && row.UTD != null && row.UTD != undefined);
  };

  const handleEdit = (index) => {
    setEditIndex(index); // Set the index of the row being edited
  };

  const handleSave = () => {
    setEditIndex(null); // Save and reset the edit index
  };

  return (
    <table className="border table-auto w-full text-sm shadow-md">
      <thead className="sticky top-0 bg-white border dark:bg-primary dark:bg-opacity-10 z-1">
        <tr className="sticky top-0 z-10">
          {showSr && <th className="border text-center uppercase">Sr.</th>}
          {columnsShow?.map((column, index) => (
            <th key={index} className="border text-center uppercase">
              {column}
            </th>
          ))}
          <th className="border text-center uppercase">Post</th>{" "}
          {/* Column for icons */}
        </tr>
      </thead>
      <tbody>
        {tableData?.map((item, rowIndex) => {
          const disabled = isRowDisabled(item);
          return (
            <tr key={rowIndex} className="hover:bg-gray-100">
              {showSr && (
                <td className="border text-center h-1">{rowIndex + 1}</td>
              )}
              {columns?.map((column, columnIndex) => {
                const isSelect = constraints[column]?.type === "Select";
                return (
                  <td key={columnIndex} className="border h-1">
                    {isSelect ? (
                      <Eselect
                        option={DropDownOp[column]}
                        name={item[column]}
                        mb={"0"}
                        initialValue={item[column]?.toString() || ""}
                        handleInputChange={(label, value) =>
                          handleInputChange(rowIndex, column, value)
                        }
                        disabled={constraints[column].disabled && disabled}
                        h={5}
                      />
                    ) : (
                      <input
                        type={
                          constraints[column].type === "DOC"
                            ? "file"
                            : constraints[column].type === "DATE"
                            ? "date"
                            : "text"
                        }
                        value={
                          constraints[column].type === "DOC"
                            ? undefined
                            : item[column] || ""
                        }
                        accept={
                          constraints[column].type === "DOC"
                            ? "image/*,application/pdf"
                            : undefined
                        }
                        onChange={(e) =>
                          handleInputChange(
                            rowIndex,
                            column,
                            constraints[column].type === "DOC"
                              ? e.target.files[0]
                              : e.target.value
                          )
                        }
                        className={`flex ${
                          Height ? "h-full" : "h-5"
                        } w-full dark:bg-input bg-white text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300`}
                        disabled={constraints[column].disabled && disabled}
                      />
                    )}
                  </td>
                );
              })}
              {/* Post Column with Icon Buttons */}
              <td className="flex justify-between gap-2 mx-1 mt-1">
                <input type="checkbox" name={"GSTINC"} />
                  <button onClick={handleSave} title="Save">
                    <MdAddChart />
                  </button>
                  <button
                    onClick={() => setEditIndex(null)}
                    title="Edit"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => handleEdit(rowIndex)}
                    title="Cancel"
                  >
                    <FaRegCopyright />
                  </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default FpTable;
