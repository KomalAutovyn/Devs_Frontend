"use client";
import React, { useEffect, useState } from "react";
import { FaShieldAlt, FaUsers } from "react-icons/fa";
import DataTable from "../../reactTable";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { Button } from "@/components/ui/button";
type LoanDetails = {
  UTD: number | null;
  EMPCODE: string | null;
  SRNO: number | null;
  REQUEST_DATE: string | null;
  TRAN_TYPE: string | null;
  REQ_AMOUNT: number | 0;
  SANC_AMOUNT: number | null;
  TENURE_MONTH: number | null;
  REPAYMENT_START_DATE: string | null;
  PENDING_BAL: number | null;
  TOTAL_RECIEVED: number | null;
  APPR_1_CODE: string | null;
  APPR_1_DATE: string | null;
  APPR_2_CODE: string | null;
  APPR_2_DATE: string | null;
  APPR_3_CODE: string | null;
  APPR_3_DATE: string | null;
  APPR_1_STATUS: number | null;
  APPR_2_STATUS: number | null;
  APPR_3_STATUS: number | null;
  FINAL_APPRV: number | null;
  REPAYMENT_DONE: number | null;
  CREATED_BY: string | null;
  LOC_CODE: number | null;
  EmpMst: {
    EMPFIRSTNAME: string | null;
    EMPLASTNAME: string | null;
  } | null;
  EMPNAME: string | null;

  Godw_Name: string | null;
};

const columns = [
  { Header: "SRNO", accessor: "user_code" },
  { Header: "Name", accessor: "user_name" },
  { Header: "Base", accessor: "Base" },
  { Header: "Target", accessor: "Target", align: "right" },
  { Header: "Mobile No", accessor: "user_mob" },
  { Header: "Email Id", accessor: "user_email" },
];
const page = () => {
  const user = useCurrentUser();
  const Router = useRouter();
  const { toast } = useToast();
  const [tabledata, setTabledata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [status, setStatus] = useState(user?.branch);
  useEffect(() => {
    fetchUserTableData();
  }, []);

  const handleclick = async () => {
    setTabledata([]);
    await fetchUserTableData();
  };

  const fetchUserTableData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/users`,
        {
          branch: status,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      console.log(result, "sksksk");
      setTabledata(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleRowDoubleClick = (rowData: LoanDetails) => {
    Router.push(
      `/autovyn/insurance/insurance/crecreation?a=${rowData.user_name}`
    );
  };

  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
  };
  return (
    <div className="">
      <div className="rounded-t bg-white dark:bg-dark mb-0 py-1">
        <div className="flex items-center justify-between px-2 md:col-span-3">
          {/* Left side: Icon + Heading */}
          <div className="flex items-center">
            <FaShieldAlt size={34} title="Payroll" />
            <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
              VIEW All CRE
            </h1>
          </div>

          {/* Right side: Back button */}
          <Button variant="print" onClick={() => window.history.back()}>
            Back
          </Button>
        </div>
      </div>

      <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
        <div className="p-2">
          <DataTable
            columns={columns}
            data={tabledata}
            height="350px"
            selectValue={"UTD"}
            showRejectButton={true}
            onRowDoubleClick={handleRowDoubleClick}
            excelname={"Cre_List"}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
