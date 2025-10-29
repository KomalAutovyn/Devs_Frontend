"use client";
import Acheckbox from "@/components/atoms/Checkbox";
 
import SelectSearch from "@/components/atoms/Select";
import SmallTitle from "@/components/atoms/smallTitle";
import React, { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import DataTable from "@/components/Templates/reactTable";
import { FaUser, FaUsers } from "react-icons/fa";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";

export default function ACBalance() {
  const { formData, setFormData } = useFormData();
  const [tabledata, setTabledata] = useState([]);
  const user = useCurrentUser();

  const handleInputChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      EmpMst: {
        ...prevData.EmpMst,
        [name]: value,
      },
    }));
  };

  const columns = [
    { Header: "Month", accessor: "MonthName", width: 10, align: "center" },
    {
      Header: "Opening Balance",
      accessor: "OpeningBalance",
      width: 10,
      align: "center",
    },
    { Header: "Debit", accessor: "TotalDebit", width: 10, align: "center" },
    { Header: "Credit", accessor: "TotalCredit", width: 10, align: "center" },
    {
      Header: "Closing Balance",
      accessor: "ClosingBalance",
      width: 10,
      align: "center",
    },
  ];

  const handleEmpChange = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Ledger/AccStatmentLedg`,
      {
        multi_loc: user?.branch,
        Ledg_Code: formData.Ledg_Code,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    setTabledata(response.data.Data);
    // console.log(response.data.Data)
  };

  const HandleCompletebtn = async () => {
    console.log('formw')
    window.location.href =  
      `${process.env.NEXT_PUBLIC_URL}/Ledger/AccountExport?compcode=${user?.Comp_Code}&Ledg_Code=${formData.Ledg_Code}&Loc_Code=${user?.branch}` };

  useEffect(() => {
    handleEmpChange();
  }, []);

  return (
    <div className="col-span-12 xl:col-span-8">
      <div className="justify-center p-4 ">
        <Card className={cn("w-full")}>
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center">
                <FaUsers size={34} className="" title="account" />
                <MediumTitle text="Account Statement" />
              </div>
              <Button variant="update" onClick={HandleCompletebtn}>
                Export Account Statement
              </Button>
            </div>
          </div>
          <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
            <div className="col-span-12 xl:col-span-12">
              <DataTable
                columns={columns}
                data={tabledata}
                filterPosition="FilterData"
                numericFilterColumns={[]}
                // onRowDoubleClick={handleTableClick}
              />
              {/* <div className="py-3"></div> */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
