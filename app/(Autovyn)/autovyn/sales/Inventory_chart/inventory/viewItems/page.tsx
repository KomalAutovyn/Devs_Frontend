"use client";
import React, { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import ItemMaster from "../_itemMaster";

const columns = [
  { Header: "S. Code", accessor: "UTD" },
  { Header: "Item Code", accessor: "ITEM_CODE" },
  { Header: "ITEM_NAME", accessor: "ITEM_NAME" },
  { Header: "ITEM_TYPE", accessor: "ItemType" },
  {
    Header: "IN STOCK QTY",
    accessor: "IN_STOCK_QTYa",
    Cell: ({ value }) => (
      <div className="text-left">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  { Header: "HSN Code", accessor: "HSN" },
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
];

const Bookingdata = () => {
  const user = useCurrentUser();
  const [data, setData] = useState([]);
  const [from, setForm] = useState(false);
  const [updateitemvendor, setUpdateitemvendor] = useState({});
  const handleRowDoubleClick = async (row) => {
    fetchformdata(row.UTD);
    setForm(true);
  };

  const fetchformdata = async (UTD) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemDataFetch`,
        {
          UTD: UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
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
  useEffect(() => {
    fetchdata();
  }, []);
  const fetchdata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemsView`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result?.data);
      setData(result?.data?.Items);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <>
      {!from && (
        <div className="grid grid-cols-12 gap-2 w-full">
          <div className="col-span-12  p-1 shadow-signUp rounded-lg dark:bg-primary dark:bg-opacity-10">
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-2 py-3">
              <h2 className="uppercase font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                View Items
              </h2>
            </div>
            <div className="w-full text-center  ">
              <DataTable
                columns={columns}
                data={data}
                onRowDoubleClick={handleRowDoubleClick}
              />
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

export default Bookingdata;
