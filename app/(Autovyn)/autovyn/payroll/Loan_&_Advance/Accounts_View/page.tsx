"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "@/components/Templates/reactTable";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import React, { useEffect, useState } from "react";
import SmallTitle from "@/components/atoms/smallTitle";
import { useToast } from "@/components/ui/use-toast";
import AinputDate from "@/components/atoms/dateInput";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

const columns = [
  { Header: "SrNo", accessor: "UTD", width: 20, align: "left" },
  {
    Header: "Request Date",
    accessor: "REQUEST_DATE",
    width: 20,
    align: "left",
  },
  {
    Header: "Employee",
    accessor: "EmployeeName",
    width: 20,
    align: "left",
  },
  {
    Header: "Tranaction",
    accessor: "TRAN_TYPE",
    width: 10,
    align: "left",
  },
  {
    Header: "Req.Amt",
    accessor: "REQ_AMOUNT",
    width: 10,
    align: "left",
  },
  {
    Header: "TENURE MONTH",
    accessor: "TENURE_MONTH",
    width: 10,
    align: "left",
  },
  {
    Header: "Repayment  start date",
    accessor: "REPAYMENT_START_DATE",
    width: 10,
    align: "left",
  },
  {
    Header: "Branch Name",
    accessor: "BranchName",
    width: 10,
    align: "left",
  },
  {
    Header: "APPROVED AMOUNT",
    accessor: "SANC_AMOUNT",
    width: 10,
    align: "left",
  },
  {
    Header: "Reason",
    accessor: "Reason",
    width: 10,
    align: "left",
  },
  {
    Header: "Approver 1 Remark",
    accessor: "appr_1_remark",
    width: 10,
    align: "left",
  },
  {
    Header: "Approver 2 Remark",
    accessor: "appr_2_remark",
    width: 10,
    align: "left",
  },
  {
    Header: "Approver 3 Remark",
    accessor: "appr_3_remark",
    width: 10,
    align: "left",
  },
];
type instdate = {
  UTD: number | null;
  INST_DATE: string | null;
};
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

const HR = () => {
  const user = useCurrentUser();
  const { toast } = useToast();

  const [tabledata, setTabledata] = useState([]);
  const [modeltable, setModeltable] = useState([]);
  const [INST_DATE, setInstDate] = useState<instdate>({
    UTD: null,
    INST_DATE: null,
  });
  const [LoanData, setLoandata] = useState<LoanDetails>({
    UTD: null,
    EMPCODE: null,
    SRNO: null,
    REQUEST_DATE: null,
    TRAN_TYPE: null,
    REQ_AMOUNT: null,
    SANC_AMOUNT: null,
    TENURE_MONTH: null,
    REPAYMENT_START_DATE: null,
    PENDING_BAL: null,
    TOTAL_RECIEVED: null,
    APPR_1_CODE: null,
    APPR_1_DATE: null,
    APPR_2_CODE: null,
    APPR_2_DATE: null,
    APPR_3_CODE: null,
    APPR_3_DATE: null,
    APPR_1_STATUS: null,
    APPR_2_STATUS: null,
    APPR_3_STATUS: null,
    FINAL_APPRV: null,
    REPAYMENT_DONE: null,
    CREATED_BY: null,
    LOC_CODE: null,
    EmpMst: {
      EMPFIRSTNAME: null,
      EMPLASTNAME: null,
    },
    EMPNAME: null,
    Godw_Name: null,
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleTableClick = async (row) => {
    setLoandata(row);
    setIsDialogOpen(true);
    await fetchfulldate(row.UTD);
  };
  const handleModelTableClick = async (row) => {
    INST_DATE;
    setInstDate((prevData) => ({
      UTD: row.UTD,
      INST_DATE: row.INST_DATE,
    }));
  };

  const fetchfulldate = async (UTD) => {
    setModeltable([]);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/AdvDeduction/findadvancedtldata`,
        {
          UTD: UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setModeltable(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const [FROMDATE, setCirrentdate] = useState(
    new Date().toISOString().substring(0, 10)
  );

  const [TODATE, setOneMonthAgo] = useState(
    new Date(new Date().setMonth(new Date().getMonth() - 1))
      .toISOString()
      .substring(0, 10)
  );

  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };

  const modelcolumns = [
    { Header: "Sr No", accessor: "INO", width: 20, align: "center" },
    {
      Header: "installment Date",
      accessor: "INST_DATE",
      width: 20,
      align: "center",
    },
    {
      Header: "installment Amount",
      accessor: "INST_AMT",
      width: 10,
      align: "center",
    },
  ];
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    setLoandata({
      UTD: null,
      EMPCODE: null,
      SRNO: null,
      REQUEST_DATE: null,
      TRAN_TYPE: null,
      REQ_AMOUNT: null,
      SANC_AMOUNT: null,
      TENURE_MONTH: null,
      REPAYMENT_START_DATE: null,
      PENDING_BAL: null,
      TOTAL_RECIEVED: null,
      APPR_1_CODE: null,
      APPR_1_DATE: null,
      APPR_2_CODE: null,
      APPR_2_DATE: null,
      APPR_3_CODE: null,
      APPR_3_DATE: null,
      APPR_1_STATUS: null,
      APPR_2_STATUS: null,
      APPR_3_STATUS: null,
      FINAL_APPRV: null,
      REPAYMENT_DONE: null,
      CREATED_BY: null,
      LOC_CODE: null,
      EmpMst: {
        EMPFIRSTNAME: null,
        EMPLASTNAME: null,
      },
      EMPNAME: null,
      Godw_Name: null,
    });
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/AdvDeduction/LoanAccountviewdata`,
        {
          dateFrom: TODATE,
          dateto: FROMDATE,
          loc_code: user?.multi,
          user_code: user?.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setTabledata(response?.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleInstchange = (name: string, value: string) => {
    console.log(name, value);
    setInstDate((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleInputChange = (name: string, value: string | number) => {
    setLoandata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const updatedate = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/AdvDeduction/updateremarkofaccount`,
        {
          UTD: LoanData.UTD,
          Remark: LoanData.account_remark,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      toast({
        title: "Successfully Updated",
        variant: "default",
      });
      setIsDialogOpen(false);
      setLoandata({
        UTD: null,
        EMPCODE: null,
        SRNO: null,
        REQUEST_DATE: null,
        TRAN_TYPE: null,
        REQ_AMOUNT: null,
        SANC_AMOUNT: null,
        TENURE_MONTH: null,
        REPAYMENT_START_DATE: null,
        PENDING_BAL: null,
        TOTAL_RECIEVED: null,
        APPR_1_CODE: null,
        APPR_1_DATE: null,
        APPR_2_CODE: null,
        APPR_2_DATE: null,
        APPR_3_CODE: null,
        APPR_3_DATE: null,
        APPR_1_STATUS: null,
        APPR_2_STATUS: null,
        APPR_3_STATUS: null,
        FINAL_APPRV: null,
        REPAYMENT_DONE: null,
        CREATED_BY: null,
        LOC_CODE: null,
        EmpMst: {
          EMPFIRSTNAME: null,
          EMPLASTNAME: null,
        },
        EMPNAME: null,
        Godw_Name: null,
      });
      fetchData();
    } catch (err) {
      console.log(err);
      setLoandata({
        UTD: null,
        EMPCODE: null,
        SRNO: null,
        REQUEST_DATE: null,
        TRAN_TYPE: null,
        REQ_AMOUNT: null,
        SANC_AMOUNT: null,
        TENURE_MONTH: null,
        REPAYMENT_START_DATE: null,
        PENDING_BAL: null,
        TOTAL_RECIEVED: null,
        APPR_1_CODE: null,
        APPR_1_DATE: null,
        APPR_2_CODE: null,
        APPR_2_DATE: null,
        APPR_3_CODE: null,
        APPR_3_DATE: null,
        APPR_1_STATUS: null,
        APPR_2_STATUS: null,
        APPR_3_STATUS: null,
        FINAL_APPRV: null,
        REPAYMENT_DONE: null,
        CREATED_BY: null,
        LOC_CODE: null,
        EmpMst: {
          EMPFIRSTNAME: null,
          EMPLASTNAME: null,
        },
        EMPNAME: null,
        Godw_Name: null,
      });
      toast({
        title: "Error in Updating",
        variant: "destructive",
      });
    }
  };
  const handleclick = async () => {
    setTabledata([]);
    await fetchData();
  };
  return (
    <main>
       <div className="rounded-t bg-white dark:bg-dark   px-6 py-1">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
            <div className="flex items-center justify-between uppercase">
              <FaUsers size={34} title="Payroll" />
              <MediumTitle text={"Accounts View "} />

            </div>
          </div>
          <Button
            variant={"print"}
            onClick={() => {
              history.back()
            }}
          >
            Back
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 px-3  rounded-b">
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={TODATE}
            name="TODATE"
            type={"date"}
            title={"Date From"}
            handleInputChange={OneMonthagodate}
          />
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={FROMDATE}
            name="FROMDATE"
            type={"date"}
            title={"Date To"}
            handleInputChange={handlecurrentdate}
          />
        </div>

        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Button variant={"save"} className="mt-6" onClick={handleclick}>
            Show Data
          </Button>
        </div>
      </div>
      <div className="">
        <DataTable
          columns={columns}
          data={tabledata}
          onRowDoubleClick={handleTableClick}
          filterPosition="FilterData"
          numericFilterColumns={[]}
        />
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-screen-xl w-full xs:h-[600]">
          <DialogHeader>
            <DialogTitle>{LoanData.EmployeeName}' s Details</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="w-full flex">
                <div className="w-full lg:w-1/2">
                  <div className="p-1 ">
                    <div className="grid grid-cols-12   gap-3 rounded-lg xs:w-auto shadow p-3 bg-off dark:bg-primary dark:bg-opacity-10">
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                        Transaction Id :{"   " + LoanData.UTD}
                      </div>
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                        EmployeeCode:
                        {"   " + LoanData.EMPCODE}
                      </div>

                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                        EmployeeName:
                        {"   " + LoanData.EmployeeName}
                      </div>
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                        TRAN TYPE:
                        {"   " + LoanData.TRAN_TYPE}
                      </div>

                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                        Request Date:
                        {"   " + LoanData.REQUEST_DATE}
                      </div>

                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                        Requested Amount:
                        {"   " + LoanData.REQ_AMOUNT}
                      </div>
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                        Tenure Month:
                        {"   " + LoanData.TENURE_MONTH}
                      </div>
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                        Branch Name:
                        {"   " + LoanData.BranchName}
                      </div>
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center">
                        Approved Amount:
                        {"  " + LoanData.SANC_AMOUNT}
                      </div>
                      <div className="col-span-12 xl:col-span-12 md:col-span-12 items-center">
                        Reason:
                        {"  " + LoanData.Reason}
                      </div>
                      <div className="py-1"></div>
                    </div>
                    <div className="grid grid-cols-12  gap-3 rounded-lg shadow p-3 mt-2 bg-off dark:bg-primary dark:bg-opacity-10">
                      <div className="col-span-12 items-center ">
                        <SmallTitle text={`Enter Remark`} />
                      </div>
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
                        <div className="p-1">
                          <Ainput
                            title="Reamark"
                            name={"account_remark"}
                            type="text"
                            handleInputChange={handleInputChange}
                            value={LoanData.account_remark}
                          />
                        </div>
                      </div>
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
                        <div className="p-1">
                          <Button
                            variant={"save"}
                            className="mt-4"
                            onClick={updatedate}
                          >
                            Update Remark
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="shadow rounded-lg bg-off dark:bg-primary dark:bg-opacity-10 mt-1">
                    <div className="p-1 ">
                      <DataTable
                        columns={modelcolumns}
                        data={modeltable}
                        onRowDoubleClick={handleModelTableClick}
                        filterPosition="FilterData"
                            numericFilterColumns={[]}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </main>
  );
};

export default HR;
