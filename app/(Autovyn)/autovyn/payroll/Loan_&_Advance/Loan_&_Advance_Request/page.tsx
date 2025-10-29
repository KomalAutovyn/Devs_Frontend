"use client";
import { cn } from "@/lib/utils";
import { FaUsers } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import Ainput from "@/components/atoms/Input";
import SmallTitle from "@/components/atoms/smallTitle";
import { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";
import SelectSearch from "@/components/atoms/Select";
import { useToast } from "@/components/ui/use-toast";
import AinputDate from "@/components/atoms/dateInput";
import MediumTitle from "@/components/atoms/MediumTitle";
type CardProps = React.ComponentProps<typeof Card>;
interface AdvanceDtl {
  INO: number | null;
  INST_DATE: string;
  INST_AMT: number | null;
  REM_BAL: number | null;
  PYMT_RECVD: number | null;
  PYMT_REC_DATE: string;
  CREATED_BY: string;
}

interface AdvanceMst {
  user_code: string | null;
  TRAN_TYPE: string | null;
  REQ_AMOUNT: number | null;
  SANC_AMOUNT: number | null;
  TENURE_MONTH: number | null;
  REPAYMENT_START_DATE: string | null;
  reason: string | null;
}

interface LoanData {
  AdvanceMst: AdvanceMst;
  AdvanceDtl: AdvanceDtl[];
}
const monthsArray = [
  { label: "1 Month", value: 1 },
  { label: "2 Month", value: 2 },
  { label: "3 Month", value: 3 },
];

export default function CardDemo({ className, ...props }: CardProps) {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [gross, setGross] = useState(0);
  const [name, setName] = useState("Tour");
  const [aprname, setaprname] = useState({
    apr1name: "",
    apr2name: "",
    apr3name: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [tabledata1, setTabledata1] = useState([]);

  var lastDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    0
  );
  var formattedLastDate =
    lastDate.getFullYear() +
    "-" +
    ("0" + (lastDate.getMonth() + 1)).slice(-2) +
    "-" +
    ("0" + lastDate.getDate()).slice(-2);

  const [data, setData] = useState<LoanData>({
    AdvanceMst: {
      user_code: user?.id,
      TRAN_TYPE: name,
      TENURE_MONTH: null,
      REPAYMENT_START_DATE: formattedLastDate,
      REQ_AMOUNT: null,
      reason: null,
    },
    AdvanceDtl: [],
  });

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/AdvDeduction/LoanRequest`,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
          params: {
            user_code: user?.id,
          },
        }
      );
      setTabledata1(response?.data?.allreq);
      setaprname((prev) => ({
        ...prev,
        apr1name: response?.data?.rep1?.Name,
        apr2name: response?.data?.rep2?.Name,
        apr3name: response?.data?.rep3?.Name,
      }));
      setGross(response?.data?.gross_salary);
    } catch (error) {
      // Handle the error here
      console.error(
        "An error occurred while fetching advanced deduction data:",
        error
      );
      // Optionally, show an error message to the user
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleclick = () => {
    if (name == "Tour") setName("Advance");
    else setName("Tour");
  };

  const handleInputChange = (name, value) => {
    if (
      name != "REPAYMENT_START_DATE" ||
      name != "APPR_3_CODE" ||
      name != "APPR_2_CODE" ||
      name != "APPR_1_CODE"
    ) {
      setData((prevData) => ({
        ...prevData,
        AdvanceMst: {
          ...prevData.AdvanceMst,
          [name]: value,
        },
      }));
    }
  };

  const columns = [
    { Header: "Sr No", accessor: "INO", width: 20, align: "left" },
    {
      Header: "Date",
      accessor: "INST_DATE1",
      width: 20,
      align: "center",
      Cell: (row) => {
        // Convert the INST_DATE to the desired format "dd/mm/yyyy"
        const date = new Date(row.value);
        const formattedDate = `${date.getDate().toString().padStart(2, "0")}/${(
          date.getMonth() + 1
        )
          .toString()
          .padStart(2, "0")}/${date.getFullYear()}`;
        return <span>{formattedDate}</span>;
      },
    },
    {
      Header: "Amount",
      accessor: "INST_AMT",
      width: 10,
      align: "left",
    },
  ];

  const columns1 = [
    {
      Header: "DATE",
      accessor: "REQUEST_DATE",
      width: 20,
      align: "left",
      Cell: (row) => {
        // Convert the INST_DATE to the desired format "dd/mm/yyyy"
        const date = new Date(row.value);
        const formattedDate = `${date.getDate().toString().padStart(2, "0")}/${(
          date.getMonth() + 1
        )
          .toString()
          .padStart(2, "0")}/${date.getFullYear()}`;
        return <span>{formattedDate}</span>;
      },
    },
    {
      Header: "REQ AMOUNT",
      accessor: "REQ_AMOUNT",
      width: 10,
      align: "left",
    },
    {
      Header: "SANC AMOUNT",
      accessor: "SANC_AMOUNT",
      width: 10,
      align: "left",
    },
    {
      Header: "Status",
      accessor: "Status",
      width: 10,
      align: "left",
    },
    {
      Header: "Delete",
      width: 5,
      Cell: ({ row }) => {
        const { UTD, Status } = row.original;
        if (Status == "Pending at Approver 1") {
          // If act_out_time is null, show the "Out" button
          return (
            <button
              className="uppercase bg-exit py-1 px-2 rounded  font-bold text-white shadow hover:bg-slate-900/90 transition-transform transform hover:-rotate-1 hover:scale-105 dark:bg-slate-50 dark:bg-primary dark:hover:bg-slate-50/90"
              onClick={() => handleCancleButtonClick(UTD)}
            >
              delete
            </button>
          );
        }
      },
    },
  ];

  const handleCancleButtonClick = async (UTD) => {
    await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/AdvDeduction/canclerequest`,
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
    toast({
      title: "Request Cancled Successfully",
      variant: "default",
    });
    await fetchData();
  };
  const handleTableClick = (row) => {};
  const showTabledata = () => {
    const months = data.AdvanceMst.TENURE_MONTH;
    const amount = data.AdvanceMst.REQ_AMOUNT;
    const repaymentStartDate = data.AdvanceMst.REPAYMENT_START_DATE; // Format: YYYY-MM-DD
    const installmentDetails = calculateEMI(
      months,
      amount,
      repaymentStartDate,
      user?.name
    );
    setTabledata(installmentDetails);
    setData((prevData) => ({
      ...prevData,
      AdvanceMst: {
        ...prevData.AdvanceMst,
        TRAN_TYPE: name,
      },
      AdvanceDtl: installmentDetails,
    }));
  };

  function calculateDates(year, monthStart) {
    const fiscalYearstart = parseInt(monthStart) >= 1 ? year : year + 1;
    const fiscalYearend = parseInt(monthStart) >= 1 ? year : year + 1;
    const startDate = new Date(fiscalYearstart, parseInt(monthStart) - 1, 2);
    const endDate = new Date(fiscalYearend, parseInt(monthStart), 1);
    return endDate.toISOString().slice(0, 10);
  }
  function calculateEMI(months, amount, repaymentStartDate, Created_by) {
    const emi = amount / months;
    let remainingBalance = amount;
    let currentDate = new Date(repaymentStartDate);
    let month = repaymentStartDate.slice(5, 7); // Extracting characters from index 5 up to index 7 (exclusive)
    let year = repaymentStartDate.slice(0, 4);
    const installmentDetails = [];
    for (let i = 1; i <= months; i++) {
      remainingBalance -= emi;
      const lastDayOfMonth1 = calculateDates(year, month);
      if (month == 12) {
        month = 1;
        year++;
      } else {
        month++;
      }

      const PYMT_RECVD = remainingBalance > 0 ? "Pending" : "Completed";
      installmentDetails.push({
        INO: i,
        INST_DATE: new Date(lastDayOfMonth1).toISOString(), // Set the date to the last day of the current month
        INST_DATE1: new Date(lastDayOfMonth1).toLocaleDateString(),
        INST_AMT: emi.toFixed(2),
        REM_BAL: Math.max(remainingBalance, 0).toFixed(2),
        PYMT_RECVD: 0,
        PYMT_REC_DATE: null,
        CREATED_BY: Created_by,
      });
    }
    return installmentDetails;
  }
  const handleSave = async () => {
    if (
      data.AdvanceMst.REQ_AMOUNT == null ||
      data.AdvanceMst.REQ_AMOUNT == null
    ) {
      toast({
        title: "Enter Requested Amount ",
        variant: "destructive",
      });
    } else if (data.AdvanceMst.REQ_AMOUNT > gross) {
      toast({
        title: "Requested Amount Cannot Be More Then Gross Salary",
        variant: "destructive",
      });
    } else if (
      data.AdvanceMst.TENURE_MONTH == null ||
      data.AdvanceMst.TENURE_MONTH == null
    ) {
      toast({
        title: "Enter Tenure Month",
        variant: "destructive",
      });
    } else if (
      data.AdvanceMst.reason == null ||
      data.AdvanceMst.reason == null
    ) {
      toast({
        title: "Enter Reason",
        variant: "destructive",
      });
    } else if (data.AdvanceDtl.length < 1) {
      toast({
        title: "Click on Show Calculation",
        variant: "destructive",
      });
    } else {
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/AdvDeduction/saveadvLoanDed`,
          data,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setTabledata([]);
        setData({
          AdvanceMst: {
            user_code: user?.id,
            TRAN_TYPE: name,
            TENURE_MONTH: null,
            REPAYMENT_START_DATE: formattedLastDate,
            REQ_AMOUNT: null,
            reason: null,
          },
        });
        await fetchData();
        toast({
          title: "Request Raised Successfully",
          variant: "default",
        });
      } catch (err) {
        toast({
          title: "Cannot Raise Raised ",
          variant: "destructive",
        });
        setTabledata([]);
        console.log(err);
      }
    }
  };
  return (
    <main className="grid grid-cols-12 w-full gap-2 mt-5">
      <div className="col-span-12 ">
        <div className="justify-center p-1 shadow dark:bg-primary dark:bg-opacity-10 rounded-lg">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex">
                <FaUsers size={34} className="mt-1" title="Payroll" />
                <MediumTitle text="TDS CALCULATION" />
              </div>
              <div className="flex justify-between gap-x-2">
                <Button variant="save" onClick={handleSave}>
                  Generate Request
                </Button>
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>

              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 w-full ">
            <div className="col-span-6 xl:col-span-2 md:col-span-6 md:gap-2">
              <div className="p-1">
                <SmallTitle text={`${name} Request`} />
              </div>
            </div>
            <div className="col-span-6 xl:col-span-2 md:col-span-6 md:gap-2">
              <div className="p-1">
                <Switch className="mt-2" onClick={handleclick} />
              </div>
            </div>

            <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2">
              <hr className="bg-body-color" />
            </div>
            <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
              <div className="p-1">
                <Ainput
                  value={data.AdvanceMst.REQ_AMOUNT}
                  handleInputChange={handleInputChange}
                  title="Requested Amount"
                  name={"REQ_AMOUNT"}
                  type="number"
                />
              </div>
            </div>

            <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
              <div className="p-1">
                <AinputDate
                  handleInputChange={handleInputChange}
                  value={new Date().toISOString().split("T")[0]}
                  title="Request Date"
                  name={"CurrentDate"}
                  type="date"
                  disabled={true}
                />
              </div>
            </div>

            <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
              <div className="p-1">
                <SelectSearch
                  selectedValue={data.AdvanceMst.TENURE_MONTH}
                  options={monthsArray}
                  title="Tenure Month"
                  name={"TENURE_MONTH"}
                  handleInputChange={handleInputChange}
                />
              </div>
            </div>
            <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
              <div className="p-1">
                <AinputDate
                  handleInputChange={handleInputChange}
                  value={data.AdvanceMst.REPAYMENT_START_DATE}
                  title="Repaymnet Start Date"
                  name={"REPAYMENT_START_DATE"}
                  type="date"
                  disabled
                />
              </div>
            </div>
            <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
              <div className="p-1">
                <Ainput
                  handleInputChange={handleInputChange}
                  value={data.AdvanceMst?.reason}
                  title="Reason"
                  name={"reason"}
                  type="text"
                />
              </div>
            </div>
            <div className="col-span-12  xl:col-span-3 md:col-span-6 flex justify-center items-center mt-6">
              <Button
                variant={"outline"}
                onClick={showTabledata}
                className="w-full"
              >
                Show {name} Calculation
              </Button>
            </div>

            <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2">
              <div className="p-1">
                <Ainput
                  value={aprname.apr1name || ""}
                  handleInputChange={handleInputChange}
                  title="Approver 1"
                  name={"APPR_1_CODE"}
                  type="text"
                  disabled={true}
                />
              </div>
            </div>

            <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2">
              <div className="p-1">
                <Ainput
                  value={aprname.apr2name || ""}
                  handleInputChange={handleInputChange}
                  title="Approver 2"
                  name={"APPR_2_CODE"}
                  type="text"
                />
              </div>
            </div>
            <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2">
              <div className="p-1">
                <Ainput
                  value={aprname.apr3name || ""}
                  handleInputChange={handleInputChange}
                  title="Approver 3"
                  name={"APPR_3_CODE"}
                  type="text"
                />
              </div>
            </div>
            <div className="py-1"></div>
          </div>
        </div>
      </div>
      <div className="col-span-12 xl:col-span-6">
        <div className="justify-center p-1 ">
          <Card className={cn("w-full", className)} {...props}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
              <div className="flex items-center justify-between p-1 rounded-md">
                <div className="flex items-center space-x-2">
                  <FaUsers size={34} title="Payroll" />
                  <SmallTitle text={`${name} Calculation`} />
                </div>
                {/* Optional: Right-side button or other content can go here */}
              </div>
            </div>

            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12">
                <DataTable
                  columns={columns}
                  data={tabledata}
                  onRowDoubleClick={handleTableClick}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="col-span-12 xl:col-span-6">
        <div className="justify-center p-1 ">
          <Card className={cn("w-full", className)} {...props}>
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
              <div className="flex items-center justify-between p-1 rounded-md">
                <div className="flex items-center space-x-2">
                  <FaUsers size={34} title="Payroll" />
                  <SmallTitle text={`My Requests`} />
                </div>
                {/* Optional: Right-side button or other content can go here */}
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12">
                <DataTable
                  columns={columns1}
                  data={tabledata1}
                  onRowDoubleClick={handleTableClick}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
