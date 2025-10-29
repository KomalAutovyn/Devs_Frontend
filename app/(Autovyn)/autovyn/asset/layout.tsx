"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import React, { useEffect, useRef, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { DownloadTableExcel } from "react-export-table-to-excel";
import axios from "axios";
import DataTable from "@/components/Templates/reactTable";
import { useRouter } from "next/navigation";

const Layout = ({ children }) => {
  const [isDialogBox, setIsDialogBox] = useState(false);
  const [popupdata, setPopupData] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter()
  const user = useCurrentUser();
  const showdata = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AssetModel`,
        { loc_code: user?.branch },
        { headers: { compcode: user?.Comp_Code,name:user?.name} }
      );
      setPopupData(result.data.Result);
    } catch (err) {
      console.log(err);
    } finally {
      setIsClicked(false);
      setIsDialogBox(true);
    }
  };
  const columns1 = [
    { Header: "Asset Serial No", accessor: "Serial_No" },
    { Header: "Asset Name", accessor: "NAME" },
    { Header: "Subcategory", accessor: "SubCategory" },
    { Header: "Category", accessor: "Category" },
    { Header: "Model", accessor: "Model" },
    { Header: "Available Quantity", accessor: "Qty", align: "right" },
    { Header: "Asset Characteristics", accessor: "Characteristics", align: "right" },
  ];
  const doubleclicked = (row) => {
    setIsDialogBox(false);
    const url = `/autovyn/asset/assetview?product=${row?.UTD}&category=${row?.CategoryId}`;
    window.open(url, "_blank");
  };
  return (
    <div>
      <div className="flex justify-end">
        <Button onClick={showdata} variant={"outline"}>
          Search Asset
        </Button>
      </div>
      <Dialog open={isDialogBox} onOpenChange={setIsDialogBox}>
        <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-2xl xs:h-[700px]">
          <DialogHeader>
            <DialogTitle>Asset View</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="">
                {/* Search Input */}
                <DataTable
                  columns={columns1}
                  data={popupdata}
                  onRowDoubleClick={doubleclicked}
                />
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      {children}
    </div>
  );
};

export default Layout;
