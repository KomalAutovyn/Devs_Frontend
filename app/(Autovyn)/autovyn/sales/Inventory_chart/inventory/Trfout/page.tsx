"use client";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import DataTable from "@/components/Templates/reactTable";
import React, { useEffect, useState } from "react";

import { FaTag, FaUsers } from "react-icons/fa";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import ItemMaster from "../_itemMaster";

import { useFormData } from "../Context/FormDataContext";
import LedgViewTable from "./LedgViewtable";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";
import InventorySelect1 from "@/components/atoms/inventoryselect1";
import Ainput from "@/components/atoms/Input";
import { EButton } from "@/components/atoms/Ebutton";
import TableComponent from "@/components/atoms/DynamicTable";
import Swal from "sweetalert2";
import { MdAccountCircle } from "react-icons/md";
import HashloaderComponent from "@/components/Templates/hashloader";

const LedgerView = () => {
  const user = useCurrentUser();
  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
      showConfirmButton: false,
      timer: 3000,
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
  const [updateitemvendor, setUpdateitemvendor] = useState({});
  const [ItemNames, setItemNames] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [Branches, setBranches] = useState([]);
  const [from, setForm] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    FromBranch: user?.branch,
    ToBranch: "",
    Created_by: user?.name,
    DtlData: [],
  });

  const SubmitData = async () => {
    const branches = Array.isArray(user?.branch)
      ? user.branch
      : typeof user?.branch === "string"
      ? user.branch.split(",")
      : [];

    if (branches.length > 1) {
      showSideAlert("Select only one Branch and refresh", "info");
      return;
    }
    try {
      let totalTransferQtyByItem;
      let rowsToSave = [];
      formData?.DtlData.forEach((row, index) => {
        totalTransferQtyByItem = tableData
          .filter((r) => r?.Item === row?.Item)
          .reduce(
            (sum, r) => parseFloat(sum) + (parseFloat(r?.TransferQty) || 0),
            0
          );

        if (row?.TransferQty) {
          if (totalTransferQtyByItem > row?.InStockQtyFrom) {
            rowsToSave.push(row);
          }
        }
      });
      if (rowsToSave?.length > 0) {
        const indexes = formData?.DtlData.map((row, index) => index + 1).join(
          ", "
        );

        showSideAlert(
          `Row No - ${indexes} has invalid Quantities please Check before Finishing the Process`,
          "warning"
        );
        return;
      }
      setIsLoading(true)
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/TransferStock`,
        {
          formData,
          ENTRTYPE: 3,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setTableData([]);
      setIsLoading(false)
      setFormData({
        FromBranch: user?.branch,
        ToBranch: "",
        Created_by: user?.name,
        DtlData: [],
      });
      showSideAlert("Transfer - Out Sucessfull", "success");
    } catch (err) {
      setIsLoading(false)
      console.log(err);
    }
  };

  const FetchLocations = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/FetchLocations`,
        {
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result?.data?.Items, "dj");
      setBranches(result?.data?.Branches);
      setItemNames(result?.data?.Items);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    FetchLocations();
  }, []);
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      FromBranch: user?.branch?.toString(),
    }));
  }, [Branches]);
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      DtlData: tableData,
    }));
  }, [tableData]);
  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleback = () => {
    setForm(false);
  };

  const ResetData = () => {
    setTableData([]);
    setFormData({
      FromBranch: user?.branch,
      ToBranch: "",
      Created_by: user?.name,
      DtlData: [],
    });
  };
  const fetchCurrentStock = async (
    Flag: number,
    branch: string,
    item: string,
    rowIndex: number
  ) => {
    if (formData?.ToBranch == "") {
      showSideAlert("Please Select To Branch", "warning");
      setTableData([]);
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/fetchCurrentStock`,
        {
          Branch: branch,
          Item: item,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      setTableData((prevTableData) =>
        prevTableData.map((row, index) =>
          index === rowIndex
            ? {
                ...row,
                ...(Flag === 1
                  ? { InStockQtyFrom: result.data.Stock[0]?.CURR_STOCK || 0 }
                  : { InStockQtyTo: result.data.Stock[0]?.CURR_STOCK || 0 }),
                Amount: result.data.Stock[0]?.Amount,
              }
            : row
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const [prevTableData, setPrevTableData] = useState([]);
  const [prevTableData1, setPrevTableData1] = useState([]);
  const [prevTableData2, setPrevTableData2] = useState([]);

  useEffect(() => {
    tableData.forEach((row, index) => {
      const prevRow = prevTableData2[index] || {};

      if (
        row?.TransferQty !== prevRow?.TransferQty ||
        row?.Amount !== prevRow?.Amount
      ) {
        if (row?.TransferQty && row?.Amount) {
          setTableData(
            tableData.map((r, i) =>
              i === index
                ? {
                    ...r,
                    TotalValue:
                      parseFloat(row?.TransferQty) * parseFloat(row?.Amount),
                  }
                : r
            )
          );
        }
      }
    });

    setPrevTableData2(
      tableData.map((row) => ({
        TransferQty: row?.TransferQty,
        Amount: row?.Amount,
      }))
    );
  }, [tableData]);
  useEffect(() => {
    tableData.forEach((row, index) => {
      const prevRow = prevTableData[index] || {};
      if (row?.Item !== prevRow?.Item) {
        if (formData?.ToBranch && row?.Item) {
          fetchCurrentStock(2, formData?.ToBranch, row?.Item, index);
        }
      }
      if (row?.Item !== prevRow?.Item) {
        if (formData?.FromBranch && row?.Item) {
          fetchCurrentStock(1, formData?.FromBranch, row?.Item, index);
        }
      }
    });

    setPrevTableData(
      tableData.map((row) => ({
        ToBranch: row?.ToBranch,
        Item: row?.Item,
      }))
    );
  }, [tableData, formData?.FromBranch, formData?.ToBranch]);
  useEffect(() => {
    tableData.forEach((row, index) => {
      const prevRow = prevTableData1[index] || {};

      const totalTransferQtyByItem = tableData
        .filter((r) => r.Item === row.Item)
        .reduce(
          (sum, r) => parseFloat(sum) + (parseFloat(r.TransferQty) || 0),
          0
        );

      if (row?.TransferQty !== prevRow?.TransferQty) {
        if (totalTransferQtyByItem > row?.InStockQtyFrom) {
          setTableData(
            tableData.map((r, i) =>
              i === index ? { ...r, TransferQty: null } : r
            )
          );

          showSideAlert(
            "Total Transfer Quantity for the same Item must be less than Current-Stock Qty(Transfer-Out)",
            "warning"
          );
        }
      }
    });
    setPrevTableData1(
      tableData.map((row) => ({
        TransferQty: row?.TransferQty,
      }))
    );
  }, [tableData]);

  const constraints = {
    Item: { type: "Select", required: true },
    InStockQtyFrom: { type: "NUMBER", required: true, disabled: true },
    InStockQtyTo: { type: "NUMBER", required: true, disabled: true },
    TransferQty: { type: "NUMBER", required: true },
    Amount: { type: "NUMBER", required: true },
    TotalValue: { type: "NUMBER", required: true, disabled: true },
  };
  const columnsShow = [
    "Part Name",
    "Current-Stock Qty(Trf-OUT)",
    "Current-Stock Qty(Trf-IN)",
    "Trf Qty",
    "Value per Item",
    "Total Value",
  ];
  const a = {};
  a["Item"] = ItemNames;
  const columns1 = [
    "Item",
    "InStockQtyFrom",
    "InStockQtyTo",
    "TransferQty",
    "Amount",
    "TotalValue",
  ];
  return (
    <>
      {!from && (
        <div className="w-full">
          <div className="col-span-12 xl:col-span-12 md:col-span-12">
            <div className="justify-center  ">
              <div className="col-span-12 md:col-span-12 lg:col-span-12 shadow-signUp rounded-2xl bg-gray-100 dark:bg-dark">
                <div className="p-4">
                  <div className="rounded-t bg-white dark:bg-dark mb-2 px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex items-center">
                        <FaTag
                          size={20}
                        />
                        <MediumTitle text={"Stock Transfer-Out"} />
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant={"save"} onClick={SubmitData}>
                          Transfer Stock
                        </Button>

                        <Button variant="print" onClick={ResetData}>
                          Reset
                        </Button>

                        <Button
                          variant="print"
                          onClick={() => window.history.back()}
                          className="flex items-center gap-2"
                        >
                          Back
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-4 mt-4 mb-2">
                    <div className="col-span-12 md:col-span-6 mb-4">
                      <Eselect
                        title="From Branch"
                        option={Branches}
                        name={"FromBranch"}
                        initialValue={formData.FromBranch?.toString()}
                        handleInputChange={handleInputChange}
                        h={9}
                        disabled={true}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-6 mb-4">
                      <Eselect
                        title="To Branch"
                        option={Branches}
                        name={"ToBranch"}
                        initialValue={formData.ToBranch?.toString()}
                        handleInputChange={handleInputChange}
                        h={9}
                      />
                    </div>
                  </div>
                  <TableComponent
                    columns={columns1}
                    tableData={tableData}
                    setTableData={setTableData}
                    constraints={constraints}
                    columnsShow={columnsShow}
                    DropDownOp={a}
                    AddBtn={true}
                    disabledProp={true}
                    DeletedisabledProp={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {from && (
        <ItemMaster
          updateitemvendor={updateitemvendor}
          handleback={handleback}
        />
      )}

<HashloaderComponent isLoading={isLoading} />
    </>
  );
};

export default LedgerView;
