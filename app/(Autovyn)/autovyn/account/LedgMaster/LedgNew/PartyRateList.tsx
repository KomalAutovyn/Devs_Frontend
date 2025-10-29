"use client";
import React, { useEffect, useState } from "react";
import SmallTitle from "@/components/atoms/smallTitle";
import { useFormData } from "../Context/FormDataContext";
interface RowData {
  Item_Code: string | number | null;
  Rate: string | number | null;
  Party_Rate: string | number | null;
  Valid_From: string | number | null;
  Valid_Upto: string | number | null;
  Qty_From: string | number | null;
  Qty_Upto: string | number | null;
}

const Page: React.FC = () => {
  const { formData, setFormData } = useFormData();
  const [EmpExperience, setEmpExperience] = useState<RowData[]>(formData.EmpExperience || []);
  const [selectedRowIndex, setSelectedRowIndex] = useState(-1);
  const [currentRow, setCurrentRow] = useState<RowData>({
    Item_Code: "",
    Rate: "",
    Party_Rate: "",
    Valid_From: "",
    Valid_Upto: "",
    Qty_From: "",
    Qty_Upto: "",
  });


  const handleInputChange = (name: keyof RowData, value: string) => {
    setCurrentRow((prevRow) => ({
      ...prevRow,
      [name]: value,
    }));
  };
  const handleTabPress = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();

      if (selectedRowIndex !== -1) {
        // Update the existing row
        const updatedEmpExperience = [...EmpExperience];
        updatedEmpExperience[selectedRowIndex] = { ...currentRow };
        setEmpExperience(updatedEmpExperience);
      } else {
        // Add a new row
        setEmpExperience([...EmpExperience, { ...currentRow }]);
      }

      setCurrentRow({
        Item_Code: "",
        Rate: "",
        Party_Rate: "",
        Valid_From: "",
        Valid_Upto: "",
        Qty_From: "",
        Qty_Upto: "",
      });

      // Reset selected row index
      setSelectedRowIndex(-1);
    }
  };

  const handleRowDoubleClick = (rowData, index) => {
    setCurrentRow(rowData);
    setSelectedRowIndex(index); // Set the selected row index
  };

  useEffect(() => {
    if (EmpExperience?.length > 0) {
      setFormData((prevData: any) => ({
        ...prevData,
        EmpExperience: EmpExperience,
      }));
    } else {
      setEmpExperience(formData.EmpExperience);
    }
  }, [formData.EmpExperience, EmpExperience]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 p-4">
        <div className="overflow-y-scroll h-96 no-visible-scrollbar">
          <table className="table-auto w-full uppercase text-xs shadow rounded-lg p-2">
            <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
              <tr className="border-b border-body-color">
                <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                  Sr No
                </th>
                <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                  Item Code
                </th>
                <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                  Rate
                </th>
                <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                  Party Rate
                </th>
                <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                  Valid From
                </th>
                <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                  Valid Upto
                </th>
                <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                  Qty From
                </th>
                <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                  Qty Upto
                </th>
              </tr>
            </thead>
            <tbody
              id="WorkDetailsTable"
              className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white"
            >
              <tr className="text-left border-b border-body-color">
                <th
                  scope="row"
                  className="border-r border-body-color px-2 py-3"
                >
                  -
                </th>
                <td className="border-r border-body-color px-2 py-3">
                  <input
                    type="text"
                    name="Item_Code"
                    className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                    value={currentRow.Item_Code}
                    onChange={(e) =>
                      handleInputChange("Item_Code", e.target.value)
                    }
                  />
                </td>
                <td className="border-r border-body-color px-2 py-3">
                  <input
                    type="text"
                    name="Rate"
                    className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                    value={currentRow.Rate}
                    onChange={(e) => handleInputChange("Rate", e.target.value)}
                  />
                </td>
                <td className="border-r border-body-color px-2 py-3">
                  <input
                    type="text"
                    name="Party_Rate"
                    className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                    value={currentRow.Party_Rate}
                    onChange={(e) =>
                      handleInputChange("Party_Rate", e.target.value)
                    }
                  />
                </td>
                <td className="border-r border-body-color px-2 py-3">
                  <input
                    type="date"
                    name="Valid_From"
                    className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                    value={currentRow.Valid_From}
                    onChange={(e) =>
                      handleInputChange("Valid_From", e.target.value)
                    }
                  />
                </td>
                <td className="border-r border-body-color px-2 py-3">
                  <input
                    type="date"
                    name="Valid_Upto"
                    className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                    value={currentRow.Valid_Upto}
                    onChange={(e) =>
                      handleInputChange("Valid_Upto", e.target.value)
                    }
                  />
                </td>
                <td className="border-r border-body-color px-2 py-3">
                  <input
                    type="text"
                    name="Qty_From"
                    className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                    value={currentRow.Qty_From}
                    onChange={(e) =>
                      handleInputChange("Qty_From", e.target.value)
                    }
                  />
                </td>
                <td className="border-r border-body-color px-2 py-3">
                  <input
                    type="text"
                    name="Qty_Upto"
                    className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                    value={currentRow.Qty_Upto}
                    onChange={(e) =>
                      handleInputChange("Qty_Upto", e.target.value)
                    }
                    onKeyDown={handleTabPress}
                  />
                </td>
              </tr>
            </tbody>
            <tbody className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10">
              {EmpExperience?.map((rowData, index) => (
                <tr
                  key={index}
                  className="text-left hover:bg-grey cursor-pointer border-b border-body-color font-bold"
                  onDoubleClick={() => handleRowDoubleClick(rowData, index)}
                >
                  <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                    {index + 1}
                  </td>
                  <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                    {rowData.Item_Code}
                  </td>
                  <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                    {rowData.Rate}
                  </td>
                  <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                    {rowData.Party_Rate}
                  </td>
                  <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                    <span className="text-light dark:text-dark">
                      {rowData.Valid_From}
                    </span>
                  </td>
                  <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                    <span className="text-light dark:text-dark">
                      {rowData.Valid_Upto}
                    </span>
                  </td>
                  <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                    {rowData.Qty_From}
                  </td>
                  <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                    {rowData.Qty_Upto}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
export default Page;
