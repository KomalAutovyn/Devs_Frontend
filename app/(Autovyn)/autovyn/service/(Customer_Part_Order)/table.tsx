import React, { useState, useEffect, useRef } from "react";
import { MdDelete, MdNoteAdd } from "react-icons/md";
import "tailwindcss/tailwind.css";
import Swal from "sweetalert2";
import Eselect from "@/components/atoms/Eselect";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";

const TableComponent = ({
  columns,
  columnsShow,
  tableData,
  setTableData,
  constraints,
  disabledProp,
  addrowbutton,
  saveflag,
  DropDownOp = {},
  Height = 0,
  AddBtn = false,
}) => {
  const inputRefs = useRef({});
  const user = useCurrentUser();
 

  // Function to show alerts
  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 5000,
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

  // Handle input changes
// Handle input changes
const handleInputChange = (rowIndex, field, value, inputIndex) => {
  const constraint = constraints[field]?.type;
  if (constraint === "NUMBER" && isNaN(value)) {
    return;
  }
  
  const newData = tableData.map((item, index) => {
    if (index === rowIndex) {
      const updatedItem = { ...item, [field]: value || "" };

      if (field === "Part_No") {
        const selectedOption = DropDownOp["Part_No"]?.find(
          (option) => option.value === value
        );
        
        // Extract label and MRP from the selected Part_No
        const label = selectedOption?.label || "";
        const labelBeforePipe = label.split("|")[1]?.trim() || "";
        updatedItem.Part_Desc = labelBeforePipe;

        // Set MRP from the selected Part_No
        const mrp = selectedOption?.MRP_PRICE || ""; // Assuming `mrp` is a key in DropDownOp["Part_No"]
        updatedItem.Mrp = mrp;
      }

      if (field === "Order_Status") {
        // Set Spm_Order_Qty to null when Order_Status is selected
        updatedItem.Spm_Order_Qty = null;
        updatedItem.Dms_Order_No = null;
        updatedItem.Order_Date = null;
      }

      return updatedItem;
    }
    return item;
  });

  setTableData(newData);
};


  // Handle row "export type" update without deleting
  const handleDeleteRow = async (rowIndex) => {
    const updatedData = [...tableData];
    const row = updatedData[rowIndex];
     console.log(row,"rowrowrow")
    updatedData[rowIndex] = { ...row, export_type: 5 };
    setTableData(updatedData);
    try {
      const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/pot_cust/deleterow`,
          {
            UID:row.UID
          },
          {
              headers: { compcode: user?.Comp_Code,name:user?.name},
          }
      );
      showSideAlert("Part Request is Cancelled ", "success");
     
  } catch (error) {
      console.error("Error", error);
  }




 
  };



  // Handle row deletion
  const handleDeletetherow = (rowIndex) => {
    const updatedData = [...tableData];
    
   
    updatedData.splice(rowIndex, 1);
 
    setTableData(updatedData);

 
    showSideAlert("Row has been deleted", "success");
  };



  // Handle keyboard navigation
  const handleKeyDown = (e, rowIndex, columnIndex, isCancelButton = false) => {
    if (e.key === "Tab") {
      if (e.shiftKey) {
        return; // Allow default behavior for Shift + Tab
      } else {
        const isLastRow = rowIndex === tableData.length - 1;
        const isLastColumn = columnIndex === columns.length - 1;

        if (isCancelButton && isLastRow) {
          e.preventDefault();
          addNewRow();
        } else if (isLastRow && isLastColumn) {
          e.preventDefault();
          addNewRow();
        }
      }
    }
  };

  // Add a new row
  const addNewRow = async () => {
    const newRow = {};
    setTableData([...tableData, newRow]);
  };

  // Initialize with a row if table data is empty
  useEffect(() => {
    if (tableData.length === 0) {
      addNewRow();
    }
  }, [tableData]);

  // Determine if a row should be disabled
  const isRowDisabled = (row) => {
    if (row.export_type == 5 || row.export_type == 2) {
      return true;
    }
    if (!user?.role1?.includes("6.1.1")) {
      return false;
    }
    const isUTDDisabled = row.UTD && row.UTD != null && row.UTD != undefined;
    const isPartNoDisabled = row.Part_No && row.Part_No.trim() !== "";
    return isUTDDisabled || isPartNoDisabled || disabledProp;
  };

  return (
    <div className="overflow-x-auto min-h-[200px] h-full">
      <table className="border table-auto w-full text-sm shadow-md">
        <thead className="sticky top-0 bg-white border dark:bg-primary dark:bg-opacity-10 z-1">
          <tr className="sticky top-0 z-10">
            <th className="border py-2 px-4 text-center uppercase">Sr.</th>
            {columnsShow?.map((column, index) => (
              <th
                key={index}
                className="border py-2 px-4 text-center text-ellipsis whitespace-nowrap uppercase"
              >
                {column}
              </th>
            ))}
            {!user?.role1?.includes("6.1.2") && (
              <th className="border py-2 px-4 text-center uppercase">Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          
          {tableData?.map((item, rowIndex) => {
            const disabled = isRowDisabled(item);
            const isExportTypeFive = item.export_type == 5;
            return (
              <tr
                key={rowIndex}
                className={`hover:bg-gray-100 ${disabled ? "  pointer-events-none" : ""} ${isExportTypeFive ? "bg-exit opacity-100" : ""}`}
              >
                <td className="border text-center h-4">{rowIndex + 1}</td>
                {columns?.map((column, columnIndex) => {
                  const isSelect = constraints[column]?.type === "Select";
                  const orderStatus = item["Order_Status"];
                  const isOrderNoDisabled =
                    column === "Dms_Order_No" && orderStatus !== "4";
                  const isOrderDateDisabled =
                    column === "Order_Date" && orderStatus !== "4";
                    const isOrderQYTDisabled =
                    column === "Spm_Order_Qty" && orderStatus !== "4";
                    // const isOrderIssueDisabled =
                    // column === "Qty_Issue" && orderStatus === "4";

                  return (
                    <td key={columnIndex} className="border h-4">
                      {isSelect ? (
                        <Eselect
                          option={DropDownOp[column]}
                          name={item[column]}
                          mb={"0"}
                          h={9}
                          className={`${constraints[column].width} -mt-2`}
                          initialValue={item[column]?.toString() || ""}
                          handleInputChange={(label, value) =>
                            handleInputChange(rowIndex, column, value, `${rowIndex}-${columnIndex}`)
                          }
                          disabled={disabled || constraints[column].disabled || isOrderDateDisabled}
                        />
                      ) : (
                        <input
                          type={constraints[column].type === "DOC" ? "file" : constraints[column].type === "DATE" ? "date" : constraints[column].type === "Time" ? "time" : "text"}
                          value={constraints[column].type === "DOC" ? undefined : item[column] || ""}
                          accept={constraints[column].type === "DOC" ? "image/*,application/pdf" : undefined}
                          onKeyDown={(e) => handleKeyDown(e, rowIndex, columnIndex)}
                          onChange={(e) =>
                            handleInputChange(rowIndex, column, constraints[column].type === "DOC" ? e.target.files[0] : e.target.value, `${rowIndex}-${columnIndex}`)
                          }
                          className={`flex ${constraints[column].width || "w-full"} ${Height ? "h-full py-1" : "h-9 py-1"}  dark:bg-input bg-white px-3 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300`}
                          disabled={disabled || constraints[column].disabled || isOrderQYTDisabled  ||  isOrderNoDisabled || isOrderDateDisabled}
                        />
                      )}
                    </td>
                  );
                })}
                {
                !user?.role1?.includes("6.1.2") && saveflag == false ? (
                  <td className="border text-center h-4">
                    <button
                      className="px-4 py-2 bg-red-500 text-exit rounded"
                      // disabled={!item.Qty_Order && !item.Adv_Part_Req}
                      onClick={() =>   handleDeletetherow(rowIndex)}
                      onKeyDown={(e) => handleKeyDown(e, rowIndex, columns.length, true)}
                    >
                      Cancel
                    </button>
                  </td>
                ) : !user?.role1?.includes("6.1.2") && saveflag == true  ?  (
                  <td className="border text-center h-4">
                    <button
                      className="px-4 py-2 bg-red-500 text-exit rounded"
                      disabled={!item.Qty_Order && !item.Adv_Part_Req}
                      onClick={() => !disabled && handleDeleteRow(rowIndex)}
                      onKeyDown={(e) => handleKeyDown(e, rowIndex, columns.length, true)}
                    >
                      Cancel
                    </button>
                  </td>
                ): ""}
              </tr>
            );
          })}
        </tbody>
      </table>

      {user?.role1?.includes("6.1.1") && addrowbutton === "true" && (
        <div className="w-full flex justify-end">
          <MdNoteAdd
            className="h-7 w-7 text-green-500 hover:cursor-pointer"
            onClick={() => addNewRow()}
          />
        </div>
      )}
    </div>
  );
};

export default TableComponent;
