"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";

interface BookDetails {
  Book_Code: string | null;
  MRN_No: string | null;
  MRN_Date: string | null;
  Chln_Id: string | null;
  Ordr_Id: string | null;
  Supp_Code: string | null;
  Supp_No: string | null;
  Supp_Date: string | null;
  GR_No: string | null;
  GR_Date: string | null;
  Spl_Note: string | null;
  part_amount_total: string | null;
  other_charges_total: string | null;
  cgst_amount_total: string | null;
  sgst_amount_total: string | null;
  igst_amount_total: string | null;
  grand_total: string | null;
  bill_qty: string | null;
  Exp_Ledg1: string | null;
  Exp_Amt1: string | null;
  Exp_Ledg2: string | null;
  Exp_Amt2: string | null;
  Exp_Ledg3: string | null;
  Exp_Amt3: string | null;
  Exp_Perc4: string | null;
  Exp_Amt4: string | null;
  State_Code: string | null;
  RegistrationType: string | null;
  GST_No: string | null;
  Ledg_Pan: string | null;
}

const initialData: BookDetails = {
  Book_Code: null,
  MRN_No: null,
  MRN_Date: null,
  Chln_Id: null,
  Ordr_Id: null,
  Supp_Code: null,
  Supp_No: null,
  Supp_Date: null,
  GR_No: null,
  GR_Date: null,
  Spl_Note: null,
  part_amount_total: null,
  other_charges_total: null,
  cgst_amount_total: null,
  sgst_amount_total: null,
  igst_amount_total: null,
  grand_total: null,
  bill_qty: null,
  Exp_Ledg1: null,
  Exp_Amt1: null,
  Exp_Ledg2: null,
  Exp_Amt2: null,
  Exp_Ledg3: null,
  Exp_Amt3: null,
  Exp_Perc4: null,
  Exp_Amt4: null,
  State_Code: null,
  RegistrationType: null,
  GST_No: null,
  Ledg_Pan: null,
};

interface RowData {
  SrNo: string;
  Item_Code: string;
  Item_Name: string;
  Bin_Loc: string;
  Ordr_No: string;
  Ordr_Qty: string;
  Unit_Rate: string;
  Disc_Perct: string;
  AddDisc_Perct: string;
  IGST_Perct: string;
  IGST_Amount: string;
  SGST_Perct: string;
  SGST_Amount: string;
  CGST_Perct: string;
  CGST_Amount: string;
  TTL_Amount: string;
  INV_Amt: string;
}

const Table = () => {
  const [purchaseData, setPurchaseData] = useState<BookDetails>(initialData);
  const [EmpExperience, setEmpExperience] = useState([]);
  const [Items, setItems] = useState([]);
  const user = useCurrentUser();

  const [currentRow, setCurrentRow] = useState({
    ItemCode: "",
    Item_Name: "",
    BinLocation: "",
    OrderNo: "",
    Qty: "",
    Taxable: "",
    DiscPerct: "",
    AddDiscPerct: "",
    SgstPerct: "",
    SgstAmt: "",
    CgstPerct: "",
    CgstAmt: "",
    IgstPerct: "",
    IgstAmt: "",
    InvAmt: "",
  });
  let gstFlag = 0;

  const handleInputChange = async (name, value) => {
    setPurchaseData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputChange2 = (name: keyof RowData, value: string) => {
    setCurrentRow((prevRow) => ({
      ...prevRow,
      [name]: value,
    }));
  };

  const handleTabPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      console.log(gstFlag, "gstFlag");
      const newRow = { ...currentRow };
      console.log(newRow, "newRow");

      setEmpExperience([...EmpExperience, newRow]);
      setCurrentRow({
        ItemCode: "",
        Item_Name: "",
        BinLocation: "",
        OrderNo: "",
        Qty: "",
        Taxable: "",
        DiscPerct: "",
        AddDiscPerct: "",
        SgstPerct: "",
        SgstAmt: "",
        CgstPerct: "",
        CgstAmt: "",
        IgstPerct: "",
        IgstAmt: "",
        InvAmt: "",
      });
    }
  };

  const handleRowDoubleClick = (rowData: RowData, index: number) => {
    setCurrentRow(rowData);
    setEmpExperience(EmpExperience.splice(0, index));
  };

  //

  return (
    <div className="overflow-x-auto">
      <table className="w-full uppercase text-xs font-bold shadow rounded-lg p-2">
        <thead className="border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white">
          <tr>
            <th className="border px-2 py-3 whitespace-nowrap">Sr No</th>
            <th className="border  px-2 py-3 whitespace-nowrap">Part No</th>
            <th className="border  px-2 py-3 whitespace-nowrap">Part Name</th>
            <th className="border  px-2 py-3 whitespace-nowrap">MasterRate</th>
            <th className="border  px-2 py-3 whitespace-nowrap">PartyRate</th>
            <th className="border  px-2 py-3 whitespace-nowrap">ValidFrom</th>
            <th className="border  px-2 py-3 whitespace-nowrap">ValidUpto</th>
          </tr>
        </thead>
        <tbody id="WorkDetailsTable">
          <tr className="text-center">
            <td scope="row">-</td>
            <td scope="row">
              <input
                type="text"
                title=""
                name="Item_Name"
                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                value={currentRow.Item_Name}
                onChange={(e) =>
                  handleInputChange2("Item_Name", e.target.value)
                }
              />
            </td>
            <td>
              <input
                type="text"
                title=""
                name="Item_Name"
                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                value={currentRow.Item_Name}
                onChange={(e) =>
                  handleInputChange2("Item_Name", e.target.value)
                }
              />
            </td>
            <td>
              <input
                type="text"
                title=""
                name="BinLocation"
                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                value={currentRow.BinLocation}
                // onChange={(e) =>
                //   handleInputChange2("BinLocation", e.target.value)
                // }
              />
            </td>
            <td>
              <input
                type="text"
                title=""
                name="OrderNo"
                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                value={currentRow.OrderNo}
                onChange={(e) => handleInputChange2("OrderNo", e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                title=""
                name="Qty"
                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                value={currentRow.Qty}
                onChange={(e) => handleInputChange2("Qty", e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                title=""
                name="Taxable"
                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                value={currentRow.Taxable}
                onChange={(e) => handleInputChange2("Taxable", e.target.value)}
              />
            </td>
          </tr>
        </tbody>
        <tbody className="bg-white dark:bg-primary dark:bg-opacity-10 divide-y divide-gray-200 py-2">
          {EmpExperience.map((rowData, index) => (
            <tr
              key={index}
              className="text-center hover:bg-gray-600 border p-2"
              onDoubleClick={() => handleRowDoubleClick(rowData, index)}
            >
              <td>{index + 1}</td>
              <td>{rowData.ItemCode}</td>
              <td>{rowData.Item_Name}</td>
              <td>{rowData.BinLocation}</td>
              <td>{rowData.OrderNo}</td>
              <td>{rowData.Qty}</td>
              <td>{rowData.Taxable}</td>
              <td>{rowData.DiscPerct}</td>
              <td>{rowData.AddDiscPerct}</td>
              <td>{rowData.SgstPerct}</td>
              <td>{rowData.SgstAmt}</td>
              <td>{rowData.CgstPerct}</td>
              <td>{rowData.CgstAmt}</td>
              <td>{rowData.IgstPerct}</td>
              <td>{rowData.IgstAmt}</td>
              <td>{rowData.InvAmt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
