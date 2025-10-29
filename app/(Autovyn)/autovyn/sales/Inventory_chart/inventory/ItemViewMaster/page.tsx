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
import { MdAccountCircle } from "react-icons/md";
import { Button } from "@/components/ui/button";

const LedgerView = () => {
  const [updateitemvendor, setUpdateitemvendor] = useState({});
  const [from, setForm] = useState(false);

  const [tabledata, setTabledata] = useState([]);
  const user = useCurrentUser();
  const router = useRouter();
  const columns = [
    { Header: "SRNO", accessor: "UTD" },
    { Header: "ITEM CODE", accessor: "ITEM_CODE" },
    { Header: "ITEM NAME", accessor: "ITEM_NAME" },
    { Header: "ITEM TYPE", accessor: "ItemType" },

    { Header: "HSN CODE", accessor: "HSN" },
    {
      Header: "PURCH PRICE",
      accessor: "PURCH_PRICE",
      Cell: ({ value }) => (
        <div className="text-right">
          {parseFloat(value ? value : 0).toFixed(2)}
        </div>
      ),
    },
    {
      Header: "SALE PRICE",
      accessor: "SALE_PRICE",
      Cell: ({ value }) => (
        <div className="text-right">
          {parseFloat(value ? value : 0).toFixed(2)}
        </div>
      ),
    },
    { Header: "BIN LOC", accessor: "BIN_LOC" },
    {
      Header: "OPENING QTY",
      accessor: "OpenQty",
      Cell: ({ value }) => (
        <div className="text-left">
          {parseFloat(value ? value : 0).toFixed(2)}
        </div>
      ),
    },
    {
      Header: "IN STOCK QTY",
      accessor: "InStockQty",
      Cell: ({ value }) => (
        <div className="text-left">
          {parseFloat(value ? value : 0).toFixed(2)}
        </div>
      ),
    },
    { Header: "OPENING VAL", accessor: "OPENING_VAL" },
  ];

  const onDoubleClick = (row) => {
    fetchformdata(row.UTD);
    setForm(true);
  };
  const fetchformdata = async (UTD) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemDataFetch`,
        {
          UTD: UTD,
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
      setUpdateitemvendor(result?.data?.Items);
    } catch (err) {
      console.log(err);
    }
  };

  const handleback = () => {
    setForm(false);
  };
  return (
    <>
      {!from && (
        <div className="w-full">
          <div className="col-span-12 xl:col-span-12 md:col-span-12">
            <div className="justify-center  ">
              <Card className={cn("w-full")}>
                <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
                  <div className="flex items-center justify-between py-1">
                    <div className="flex items-center">
                      <FaTag size={20} className="" title="account" />
                      <MediumTitle text="VIEW ITEM MASTER" />
                    </div>
                    <Button
                      variant="print"
                      className="flex items-center gap-1"
                      onClick={() => window.history.back()}
                    >
                      Back
                    </Button>
                  </div>
                </div>

                <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
                  <div className="col-span-12 xl:col-span-12 md:col-span-12 ">
                    <LedgViewTable
                      columns={columns}
                      initialData={tabledata}
                      onRowDoubleClick={onDoubleClick}
                    />
                  </div>
                </CardContent>
              </Card>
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
    </>
  );
};

export default LedgerView;
