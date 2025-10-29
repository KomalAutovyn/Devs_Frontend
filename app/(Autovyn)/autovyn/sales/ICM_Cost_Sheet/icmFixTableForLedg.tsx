import React, { useState, useEffect, useRef } from "react";
import Swal from "sweetalert2";
import InventorySelect1 from "@/components/atoms/inventoryselect1";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import InventorySelect from "@/components/atoms/inventoryselect";
import InventorySelect1New from "@/components/atoms/inventoryselect1New";

const IcmFixTableForLedg = ({
  columns,
  columnsShow,
  tableData,
  setTableData,
  constraints,
  disabledProp,
  rows,
  showSr,
  UTD,
  DropDownOp = [],
  Height = 0,
}) => {
  const inputRefs = useRef({});
  const [selectedLedg, setSelectedLedg] = useState(null);
  // Initialize with 3 blank rows
  useEffect(() => {
    if (tableData.length === 0) {
      const initialRows = Array(rows).fill({});
      setTableData(initialRows);
    }
  }, [tableData, setTableData]);

  const handleInputChange = (rowIndex, field, value) => {
    const constraint = constraints[field].type;
    if (constraint === "NUMBER") {
      if (isNaN(value)) {
        return;
      }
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

  const user = useCurrentUser();
  const masterdataledgers = async (inputValue) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/LedgmstData`,
        { search: inputValue, Loc_Code: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      return result.data.LedgerNames;
    } catch (error) {
      console.error("Error fetching data:", error);
      return [];
    }
  };

  const GetSetLedgers = async (UTD) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/GetSetLedgers`,
        { UTD: UTD },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      console.log(result.data, "KOMALNUWAL");

      // Extract ledger names
      const fetchedNames = [
        result.data.Result.Prty_Name_1New || "",
        result.data.Result.Prty_Name_2New || "",
        result.data.Result.Prty_Name_3New || "",
      ];

      const fetchedItems = await Promise.all(
        fetchedNames.map(masterdataledgers)
      );
      console.log(fetchedItems, "fetchedItems");
      // Map to labels
      const selectedLedgers = fetchedItems.map((items, index) => {
        return (
          items.find((item) => item.value === fetchedNames[index])?.value || ""
        );
      });

      // Update tableData for the first three rows
      setTableData((prev) =>
        prev.map((row, index) => ({
          ...row,
          Prty_Name_1: selectedLedgers[index] || row.Prty_Name_1,
        }))
      );
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (UTD) {
      GetSetLedgers(UTD);
    }
  }, [UTD]);

  return (
    <>
      <table className="border table-auto w-full text-sm shadow-md">
        <thead className="sticky top-0 bg-white border dark:bg-primary dark:bg-opacity-10 z-1">
          <tr className="sticky top-0 z-10">
            {showSr && <th className="border text-center uppercase">Sr.</th>}
            {columnsShow?.map((column, index) => (
              <th key={index} className="border text-center uppercase">
                {column}
              </th>
            ))}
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
                    // <InventorySelect1
                    //   name={item[column]}
                    //   option={DropDownOp[column]}
                    //   handleInputChange={(label, value) =>
                    //     handleInputChange(rowIndex, column, value)
                    //   }
                    //   fetchOptions={masterdataledgers}
                    //   initialValue={item[column]?.toString() || ""}
                    //   // selectedItem={selectedLedg}
                    //   className={"w-full h-full"}
                    //   disabled={constraints[column].disabled && disabled}
                    // />
                    <td key={columnIndex} className="border h-5 ">
                      {isSelect ? (
                        <InventorySelect1New
                          option={DropDownOp[column]}
                          name={item[column]}
                          initialValue={item[column]?.toString() || ""}
                          handleInputChange={(label, value) =>
                            handleInputChange(rowIndex, column, value)
                          }
                          className={"w-full h-full"}
                          disabled={constraints[column].disabled && disabled}
                          fetchOptions={masterdataledgers}
                          selectedItem={tableData[rowIndex]?.[column]}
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
                            Height ? Height : "h-full"
                          } w-full dark:bg-input bg-white text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300`}
                          disabled={constraints[column].disabled && disabled}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default IcmFixTableForLedg;
