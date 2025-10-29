import React, { useEffect } from "react";
import "tailwindcss/tailwind.css";
import Eselect from "@/components/atoms/Eselect";


const parseFormattedNumber = (value) => {
  // Remove commas and parse as float
  return parseFloat(value.replace(/,/g, ''));
};
const TdsTable = ({
  columns,
  columnsShow,
  tableData,
  setTableData,
  constraints,
  DropDownOp,
  totals, // Receive totals as a prop
  Residence
}) => {
  const handleInputChange = (rowIndex, field, value) => {
    const newData = tableData?.map((item, index) => {
      if (index === rowIndex) {
        return { ...item, [field]: value || "" };
      }
      return item;
    });
    setTableData(newData);
  };
  // useEffect(() => {
  //   const value = parseFloat(totals._03.replace(/,/g, '')) - (parseFloat(totals._01.replace(/,/g, '')) * 0.1);
  //   const updatedTableData = tableData.map(item => ({
  //     ...item,
  //     _04: parseFloat(value) > 0 ? (value / 12).toFixed(2) : '0.00'
  //   }));
  //   setTableData(updatedTableData);
  // }, [totals._03]);

  // useEffect(() => {
  //   const calculateValues = () => {
  //     let val1 = 0;
  //     let val2 = 0;

  //     const residence = Residence;
  //     const tot01 = parseFloat(totals._01?.replace(/,/g, '')) || 0;
  //     const tot03 = parseFloat(totals._03?.replace(/,/g, '')) || 0;

  //     // Calculate Val_1 based on residence
  //     if (residence === 'METRO') {
  //       if (tot01 > 0) {
  //         val1 = tot01 * 0.50;
  //       }
  //     } else {
  //       val1 = tot01 * 0.40;
  //     }

  //     // Calculate Val_2
  //     if (tot03 > 0) {
  //       val2 = tot03 - (tot01 * 0.10);
  //       if (val2 < 0) {
  //         val2 = 0;
  //       }
  //     }
  //     // Adjust Val_1
  //     if (val1 > val2) {
  //       val1 = val2;
  //     }
  //     // Assume this is a limit check
  //     if (val1 > 241400) {
  //       // No adjustment required
  //     }
  //     // Distribute the value across months
  //     const monthlyValue = (val1 / 12).toFixed(2); // Format to 2 decimal places
  //     const updatedTableData = tableData.map(item => ({
  //       ...item,
  //       _04: monthlyValue
  //     }));
  //     setTableData(updatedTableData);
  //   };

  //   calculateValues();
  // }, [Residence, totals._01, totals._03]);


  return (
    <table className="border table-auto w-full text-xs shadow-md">
      <thead className="sticky top-0 z-1 h-6 bg-white border dark:bg-input ">
        <tr>
          <th className="border text-center uppercase text-xs p-0.5">Month</th>
          {columnsShow?.map((column, index) => (
            <th
              key={index}
              className="border text-center uppercase h-6 text-xs text-ellipsis whitespace-nowrap font-normal"
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="bg-white  dark:bg-dark">
        {tableData?.map((item, rowIndex) => (
          <tr key={rowIndex} className="hover:bg-gray-100 h-4">
            <td className={`border text-center p-0.5 ${item.Month === "Total" ? "font-extrabold" : ""}`}>
              {item.Month}
            </td>
            {columns?.map((column, columnIndex) => {
              const isSelect = constraints[column]?.type === "Select";
              return (
                <td key={columnIndex} className="border h-4">
                  {isSelect ? (
                    <Eselect
                      option={DropDownOp[column]}
                      name={item[column]}
                      initialValue={item[column]?.toString() || ""}
                      handleInputChange={(label, value) =>
                        handleInputChange(rowIndex, column, value)
                      }
                      disabled={constraints[column].disabled}
                    />
                  ) : (
                    <input
                      type={
                        constraints[column].type === "DOC"
                          ? "file"
                          : constraints[column].type === "DATE"
                            ? "date"
                            : constraints[column].type === "NUMBER"
                              ? "number"
                              : "text"
                      }
                      value={
                        constraints[column].type === "DOC"
                          ? undefined
                          : item[column] || 0.00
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
                      className={`flex h-full w-full dark:bg-input text-right bg-white text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-xs file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300`}
                      disabled={constraints[column].disabled}
                    />
                  )}
                </td>
              );
            })}
          </tr>
        ))}
        {/* Totals Row */}
        <tr className="font-bold">
          <td className="border text-center p-0.5">Total</td>
          {columns?.map((column, columnIndex) => (
            <td key={columnIndex} className="border p-0.5 text-right">
              {totals[column] || "0.00"}
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
};

export default TdsTable;
