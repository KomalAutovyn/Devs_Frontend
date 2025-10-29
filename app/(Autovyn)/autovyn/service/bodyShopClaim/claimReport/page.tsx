"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import Ainput from "@/components/atoms/Input";
import { FaTools } from "react-icons/fa";
const option = [
  {
    value: "7",
    label: "All Data",
  },
  {
    value: "1",
    label: "Gatepass Pending",
  },
  {
    value: "2",
    label: "Generated Gatepass",
  },
  {
    value: "3",
    label: "Manager Approval Pending",
  },
  {
    value: "4",
    label: "Manager Approval Done",
  },
  {
    value: "5",
    label: "Accounts Approval Pending",
  },
  {
    value: "6",
    label: "Accounts Approval Done",
  },
];
const columns = [
  { Header: "customer Name", accessor: "CUST_NAME" },
  { Header: "Registration no.", accessor: "VEHREGNO" },
  { Header: "Claim no.", accessor: "CLAIM_NO" },
  {
    Header: "GatePass Generated(Y/N)",
    accessor: "TranId",
    Cell: ({ value }) => (
      <div
        style={{
          color: value ? "green" : "red",
        }}
      >
        {value ? "Yes" : "No"}
      </div>
    ),
    align: "right",
  },
  { Header: "BR Invoice", accessor: "BR_INV" },
  { Header: "BI Invoice", accessor: "BI_INV" },
  {
    Header: "Date",
    accessor: "Created_At",
    Cell: ({ value }) => {
      if (!value) return "";
      const date = new Date(value);
      const formattedDate = date
        .toLocaleDateString("en-GB")
        .split("/")
        .join("-");
      return formattedDate;
    },
  },
  {
    Header: "Total Invoice Amount",
    accessor: "TotalInvAmt",
    Cell: ({ value }) => parseFloat(value ? value : 0).toFixed(2),
    align: "right",
  },
  {
    Header: "Customer Paid Amount",
    accessor: "ACT_AMT_CUST",
    Cell: ({ value }) => parseFloat(value ? value : 0).toFixed(2),
    align: "right",
  },
  {
    Header: "DO Amount",
    accessor: "INS_REC_AMT",
    Cell: ({ value }) => parseFloat(value ? value : 0).toFixed(2),
    align: "right",
  },

  { Header: "GatePass Date", accessor: "GpDate" },
  { Header: "Service Advisor", accessor: "SERV_ADV" },
  { Header: "Surveyor", accessor: "SURV_NAME" },
  { Header: "Gate Pass Approver", accessor: "GatePassApprover" },
  { Header: "Driving Liscence Uploaded", accessor: "DrivingLiscence" },
  { Header: "IDCARD Uploaded", accessor: "IDCARD" },
  { Header: "Insurance Policy Uploaded", accessor: "InsurancePolicy" },
  { Header: "Car Papers Uploaded", accessor: "CarPapers" },
  { Header: "Survey Report Uploaded", accessor: "SurveyReport" },
  { Header: "Estimate Document Uploaded", accessor: "EstimateDocument" },
  { Header: "Insurance Document Uploaded", accessor: "InsuranceDocument" },
  { Header: "CustInvoice Document Uploaded", accessor: "CustInvoiceDocument" },
  { Header: "Assessment Report Uploaded", accessor: "AssessmentReport" },
  { Header: "Location", accessor: "Location" },
];

const Table4 = () => {
  const [tabledata, setTabledata] = useState([]);
  const [Branch, setBranch] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();
  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [fromData, setFromData] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    Status: "7",
    Location: user?.branch,
  });
  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const data = async () => {
    setIsLoading(true);
    setTabledata([])
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/claimReport`,
        {
          DATE_FROM: fromData?.DATE_FROM,
          DATE_TO: fromData?.DATE_TO,
          Status: fromData?.Status,
          multi_loc: fromData.Location,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      setTabledata(result.data.BscData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const api = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "sgsyc");
      setBranch(result.data.branch);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };


  useEffect(() => {
    data();
    api();
  }, []);

  const router = useRouter();
  const onDoubleClick = async (row) => {
    // router.push(`/autovyn/service/bodyShopClaim?UTD=${row.UTD}`);
  };

  const handleBack = () => {
    history.back();
  };

  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                {" "}
                <FaTools size={34} className="" title="Payroll" />
                <div className="ml-4">Claim Report</div>
              </div>
              <div className="flex">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  back
                </Button>
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-12 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
            id="pdfContent"
          >
            <div className="lg:col-span-2 md:col-span-6 col-span-6">
              <Ainput
                title="DATE FROM"
                type="date"
                name="DATE_FROM"
                value={fromData.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-6">
              <Ainput
                title="DATE TO"
                type="date"
                name="DATE_TO"
                value={fromData.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-8">
              {" "}
              <SelectSearch
                title="Status"
                options={option}
                name="Status"
                selectedValue={fromData.Status}
                handleInputChange={handleDateChange}
              ></SelectSearch>
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-8">
              <SelectSearch
                title="Branch"
                options={Branch}
                name="Location"
                selectedValue={fromData.Location?.toString()}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-4 mt-6">
              <Button variant={"save"} onClick={data}>
                show
              </Button>
            </div>
          </div>
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={onDoubleClick}
            filterPosition="FilterData"
                            numericFilterColumns={[]}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table4;
