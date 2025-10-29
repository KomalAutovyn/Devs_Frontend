"use client";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import DataTable from "@/components/Templates/approvertable";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user"
import axios from "axios";
import AinputDate from "@/components/atoms/dateInput";
import MediumTitle from "@/components/atoms/MediumTitle";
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



const page = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [tabledata, setTabledata] = useState([]);
  const [check, setCheck] = useState(true);
  const [FROMDATE, setCirrentdate] = useState(
    new Date().toISOString().substring(0, 10)
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [LoanData, setLoandata] = useState<LoanDetails>(
    {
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
  const [TENURE_MONTH, setTENURE_MONTH] = useState(0);
  const [SANCAMOUNT, setSANCAmount] = useState<SANC_AMOUNT>({
    UTD: null,
    SANC_AMOUNT: null,
  });
  const [TODATE, setOneMonthAgo] = useState(
    new Date(new Date().setMonth(new Date().getMonth() - 1))
      .toISOString()
      .substring(0, 10)
  );
  const [status, setStatus] = useState("0");
  useEffect(() => {
    fetchData();
  }, [status]);
  const fetchData = async () => {
    setCheck(true);
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}/AdvDeduction/viewapproal3dataforLoan`, {
        dateFrom: TODATE,
        dateto: FROMDATE,
        status: status,
        user_code: user?.id
      },

        {
          headers: {
            compcode: user?.Comp_Code,
            name:user?.name,
          }
        }
      )
      console.log(response?.data, "s")
      setTabledata(response?.data)
      setCheck(false);
    } catch (err) {
      setCheck(false);
      console.log(err)
    }

  };

  const options = [
    { label: "Pending", value: 0 },
    { label: "Approve", value: 1 },
    { label: "Reject", value: 2 },
  ];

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
      Header: "Transction",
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
      Header: "Closing",
      accessor: "Closing",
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
  ];


  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };

  const handleclick = async () => {
    setTabledata([]);
    await fetchData();
  };

  const handleRowDoubleClick = (rowData: LoanDetails) => {
    setIsDialogOpen(true);
    setLoandata(rowData);
    setSANCAmount((prevData) => ({
      ...prevData,
      SANC_AMOUNT: rowData.SANC_AMOUNT, // Provide a fallback value if REQ_AMOUNT is null
      UTD: rowData.UTD,
    }));
    setTENURE_MONTH(rowData.TENURE_MONTH);
  };
  const handleapprove = async () => {
    if (status != 0) {
      toast({
        title: "Cannot Approve This Entry",
        variant: "destructive",
      });
      return;
    }
    setCheck(true);

    const UTDArray = selectedrowdata?.map(item => item.id);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_URL}/AdvDeduction/approveby3Loan`, {
        UTD: UTDArray,
        appr_3_Remark: LoanData.appr_3_remark
      }, {
        headers: {
          compcode: user?.Comp_Code,
          name:user?.name,
        }
      })
      toast({
        title: "Successfully Approved",
        variant: "default",
      });
      await fetchData();
      setCheck(false);


    } catch (err) {
      setCheck(false);

      console.log(err)
      toast({
        title: "Error in Approving",
        variant: "destructive",
      });
    }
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
    })
    setSANCAmount({
      UTD: null,
      SANC_AMOUNT: null,
    })
    setTENURE_MONTH(0)
    setsellectedrowdata([])

  };

  const handlereject = async () => {
    if (status != 0) {
      toast({
        title: "Cannot Reject This Entry",
        variant: "destructive",
      });
      return;
    }
    setCheck(true);

    const UTDArray = selectedrowdata?.map(item => item.id);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_URL}/AdvDeduction/rejectby3Loan`, {
        UTD: UTDArray,
        appr_3_Remark: LoanData.appr_3_remark
      }, {
        headers: {
          compcode: user?.Comp_Code,
          name:user?.name,
        }
      })
      toast({
        title: "Successfully Rejected",
        variant: "default",
      });
      await fetchData();
      setCheck(false);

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
      })
      setSANCAmount({
        UTD: null,
        SANC_AMOUNT: null,
      })
      setTENURE_MONTH(0)
      setsellectedrowdata([])
    } catch (err) {
      setCheck(false);
      console.log(err)
      toast({
        title: "Error in Rejecting",
        variant: "destructive",
      });
    }
    setLoandata({})

  };




  const handleAmountUpdate = async () => {
    try {

      await axios.post(`${process.env.NEXT_PUBLIC_URL}/AdvDeduction/Updateamountandmonth`, {
        UTD: SANCAMOUNT.UTD,
        amt: SANCAMOUNT.SANC_AMOUNT,
        tenure_month: TENURE_MONTH,
        user_code: user?.id
      }, {
        headers: {
          compcode: user?.Comp_Code,
          name:user?.name,
        }
      })
      toast({
        title: "Successfully Updated",
        variant: "default",
      });

    } catch (err) {
      console.log(err)
      toast({
        title: "Error in Updating",
        variant: "destructive",
      });
    }
    await fetchData();
    setIsDialogOpen(false)

  };

  const updateAmount = async () => {
    if (status != 0) {
      return;
    }
    await handleAmountUpdate();
  };

  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
  };


  const handleInputChange = (name: string, value: string | number) => {
    setLoandata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleTenureMonth = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = Number(e.target.value);
    if (inputValue > LoanData.TENURE_MONTH || inputValue < 0) {
      setTENURE_MONTH(LoanData.TENURE_MONTH);
    } else {
      setTENURE_MONTH(e.target.value);
    }
  };
  const handleSANC_AMOUNT = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = Number(e.target.value); // Convert string to number
    if (inputValue > LoanData?.REQ_AMOUNT) {
      setSANCAmount((prevData) => ({
        ...prevData,
        SANC_AMOUNT: LoanData.REQ_AMOUNT,
      }));
    } else {
      setSANCAmount((prevData) => ({
        ...prevData,
        SANC_AMOUNT: inputValue,
      }));
    }
  };

  return (
    <div className="grid  grid-cols-12">
      <div className="col-span-12">
      <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex">
              <FaUsers size={34} className="mt-1" title="Payroll" />
              <MediumTitle text=" APPROVER 3 GRID" />
            </div>
            <div className="flex justify-between gap-x-2">

              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>

            </div>
          </div>
        </div>


        <div className="grid grid-cols-12 gap-2 p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
            <AinputDate
              value={TODATE}
              name="TODATE"
              type={"date"}
              title={"Date From"}
              handleInputChange={OneMonthagodate}
            />
          </div>
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
            <AinputDate
              value={FROMDATE}
              name="FROMDATE"
              type={"date"}
              title={"Date To"}
              handleInputChange={handlecurrentdate}
            />
          </div>
          <div className="col-span-12 md:col-span-3 sm:col-span-6">
            <SelectSearch
              title={"Status"}
              options={options}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div>
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
            <Button variant={"save"} className="mt-6" onClick={handleclick}>
              show data
            </Button>
          </div>
        </div>

        <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
          <div className="p-2">

            <DataTable
              columns={columns}
              data={tabledata}
              handleapprove={handleapprove}
              setsellectedrowdata={setsellectedrowdata}
              height="350px"
              selectValue={"UTD"}
              texta={"Approve"}
              handlereject={handlereject}
              showRejectButton={true}
              onRowDoubleClick={handleRowDoubleClick}
            />
            <Ainput
              type="text"
              title="Remark"
              name="appr_3_remark"
              value={LoanData.appr_3_remark}
              handleInputChange={handleInputChange} // Ensure proper handling
            />

          </div>
        </div>
        <div className="col-span-12 mt-2 items-center">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-full max-w-screen-md xs:h-[550px] bg-off dark:bg-dark">
              <DialogHeader>
                <DialogTitle>{LoanData.EmployeeName} ' s Details</DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-12 gap-4 h-full ">
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                      Transaction Id :{"   " + LoanData.UTD}
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center ">
                      Employee Code:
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
                    <div className="col-span-12 xl:col-span-3 md:col-span-3 items-center text-xl  whitespace-nowrap text-ellipsis">
                      Approved Amount:
                    </div>
                    <div className="col-span-6 xl:col-span-3 md:col-span-3 items-center ">
                      <input
                        onChange={handleSANC_AMOUNT}
                        value={SANCAMOUNT.SANC_AMOUNT}
                        type="number"
                        name="SANC_AMOUNT"
                        className="border-0 px-1.5 py-1.5 dark:bg-primary dark:bg-opacity-10 rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-3 md:col-span-3 items-center text-xl whitespace-nowrap text-ellipsis">
                      Tenure Month:
                    </div>
                    <div className="col-span-6 xl:col-span-3 md:col-span-3 items-center ">
                      <input
                        onChange={handleTenureMonth}
                        value={TENURE_MONTH}
                        type="number"
                        name="TENURE_MONTH"
                        className="border-0 px-1.5 py-1.5 dark:bg-primary dark:bg-opacity-10 rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                      />

                    </div>
                    <div className="col-span-12 xl:col-span-12 md:col-span-12 justify-center items-center">
                      <Button variant={"update"} onClick={updateAmount}>
                        Update
                      </Button>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default page;
