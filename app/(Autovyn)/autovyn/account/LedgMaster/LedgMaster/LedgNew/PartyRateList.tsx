"use client";
import SmallTitle from "@/components/atoms/smallTitle";
import React, { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { Card, CardContent } from "@/components/ui/card";
import Table  from "./table";

interface RowData {
  Aset_Code: string;
  Asset_Serial_no: string;
  Asset_Type: string;
  Issue_Date: string;
  Revoke_Date: string;
  Lost_Date: string;
  Revoke_Rem: string;
}

const PartyRateList: React.FC = () => {
  const { formData, setFormData } = useFormData();
  const [AssetIssue, setAssetIssue] = useState<RowData[]>([]);
  const [currentRow, setCurrentRow] = useState<RowData>({
    Aset_Code: "",
    Asset_Serial_no: "",
    Asset_Type: "",
    Issue_Date: "",
    Revoke_Date: "",
    Lost_Date: "",
    Revoke_Rem: "",
  });

  const handleInputChange = (name: keyof RowData, value: string) => {
    setCurrentRow((prevRow) => ({
      ...prevRow,
      [name]: value,
    }));
  };
  const handleTabPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const newRow = { ...currentRow };

      setAssetIssue([...AssetIssue, newRow]);
      setCurrentRow({
        Aset_Code: "",
        Asset_Serial_no: "",
        Asset_Type: "",
        Issue_Date: "",
        Revoke_Date: "",
        Lost_Date: "",
        Revoke_Rem: "",
      });
    }
  };

  useEffect(() => {
    if (AssetIssue?.length > 0) {
      setFormData((prevData: any) => ({
        ...prevData,
        AssetIssue: AssetIssue,
      }));
    } else {
      setAssetIssue(formData.AssetIssue);
    }
    // setWorkDetails(formData.workDetails);
  }, [formData.AssetIssue, AssetIssue]);

  return (
    <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 md:col-span-12 col-span-12">
            <div className="justify-center  ">
                <CardContent className="grid grid-cols-12 gap-0 rounded-md pb-2 w-full">
                  <div className="col-span-12 xl:col-span-12">
                  <Table/>
                  </div>
                </CardContent>
            </div>
          </div>
        </div>
        </div>
     

  );
};
export default PartyRateList;
