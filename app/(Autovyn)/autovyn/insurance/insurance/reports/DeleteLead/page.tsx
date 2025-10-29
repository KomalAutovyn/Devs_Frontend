"use client";
import { Button } from "@/components/ui/button";
import Ainput from "../../Input";
import React, { useEffect, useState } from "react";
import { FaShieldAlt, FaUsers } from "react-icons/fa";
import { useToast } from "@/components/ui/use-toast";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { useDebounce } from "use-debounce";
import { useDateRange } from "@/app/hooks/use-date-range";
import DataTable from "./_approvaltable";
import HashloaderComponent from "@/components/Templates/hashloader";


const columns = [
  { Header: "Sr.", accessor: "SRNo" },
  { Header: "Lead Number", accessor: "LEAD" },
  {
    Header: "Lead Date", accessor: "LeadDate", align: "right",
    Cell: ({ value }) => {
      if (!value) return ""; 

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; 

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;
      return formattedDate;
    },
  },
  { Header: "Policy No", accessor: "Policy_No" },
  { Header: "Cre Name", accessor: "CRE_NAME" },
  { Header: "Customer Name", accessor: "Customer_Name" },
  { Header: "Web Policy", accessor: "Web_Policy" },
  {
    Header: "Policy Due",
    accessor: "Policy_Due",
    Cell: ({ value }) => {
      if (!value) return ""; 

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; 

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;
      return formattedDate;
    },
  },
  { Header: "Chassis No", accessor: "Chassis_No" },
  { Header: "Engine No", accessor: "Engine_No" },
  { Header: "Registration No", accessor: "Registration_No" },
  { Header: "Sub Model", accessor: "Sub_Model" },
  { Header: "Customer City", accessor: "Cust_City" },
  { Header: "MobileNo", accessor: "MobileNo" },
  { Header: "Policy Renewal Type", accessor: "Policy_Ren_Type" },
  { Header: "Policy Sub Type", accessor: "Policy_Sub_Type" },
];

 

const page = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [status, setStatus] = useState("1");
  const [tabledata, setTabledata] = useState([]);
  const [filter, setFilter] = useState([]);
  const [length, setLength] = useState()
  const [PolicyRenType, setPolicyRenType] = useState();
  const [CRE, setCRE] = useState();
  const [CREName, setCREName] = useState();
  const [compCode, setCompCode] = useState();
  const [debouncedCompCode] = useDebounce(compCode, 500);
  const [isLoading, setIsLoading] = useState(false);

  const exportToExcel = async () => {
    window.location.href = `${process.env.NEXT_PUBLIC_URL
      }/insurance/reassignreport?dateFrom=${TODATE}&dateto=${FROMDATE}&compcode=${user?.Comp_Code}&PolicyRenType=${PolicyRenType}&cre=${CREName}&branch=${user?.branch}`;
  }

  const [dateRange, setDateRange] = useDateRange()
  const [FROMDATE, setCirrentdate] = useState(
    dateRange.to || new Date(new Date().setMonth(new Date().getMonth() + 2))
      .toISOString()
      .substring(0, 10)
  );
  const [check, setCheck] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [TODATE, setOneMonthAgo] = useState(
    dateRange.from || new Date(new Date().setMonth(new Date().getMonth()))
      .toISOString()
      .substring(0, 10)
  );

  const [usersoptions, setUsersOptions] = useState([]);
  const [users, setUsers] = useState(null);

  function filterData(dataArray: any, status: any) {
    if (status === "2") {
      // Filter where Cre_Code is null
      return dataArray.filter((item) => item.CRE_NAME === null);
    } else if (status === "1") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.CRE_NAME !== null);
    }
  }
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    setTabledata([]);
    try {
      setIsLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/ViewDeleteData`,
        {
          dateFrom: TODATE,
          dateto: FROMDATE,
          user_code: user?.id,
          branch: user?.branch,
          PolicyRenType: PolicyRenType,
          CREName: CREName
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(response?.data, "ViewDeleteData");

      setTabledata(response?.data);
      setLength(response?.data.length);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };



  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };



  React.useEffect(() => {
    if (debouncedCompCode?.length >= 3) {
      const findany = async () => {
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/insurance/ViewDeleteDatabysearch`,
            {
              compCode: compCode,
              username: user?.name,
              branch: user?.branch
            },
            {
              headers: {
                compcode: user?.Comp_Code, name: user?.name,
              },
            }
          );
          console.log(response, "ViewDeleteDatabysearch");
          setTabledata(response?.data);
          setFilter(filterData(response?.data, "all"));
        } catch (err) {
          console.log(err);
        }
      };
      findany();
    }
  }, [debouncedCompCode]);


  const handleclick = async () => {
    setTabledata([]);
    await fetchData();
  };
  const handleComp_Code = (e: any) => {
    setCompCode(e.target.value);
  };

  const handleRowDoubleClick = (rowData: LoanDetails) => {

  };
  const handleselectchange = (name: string, value: number) => {
    setUsers(value);
  };
 
  const handleapprove = async () => {
    setCheck(true);
    const UTDArray = selectedrowdata?.map((item) => item.id);
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/UpdateExportType`,
        {
          SRNO: UTDArray,
          
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      toast({
        title: "Data Deleted Successfully",
        variant: "destructive",
      });
      fetchData()
      console.log(result, "UpdateExportType");
   
    } catch (err) {
      console.log(err);
      toast({
        title: "Error in Assigning",
        variant: "destructive",
      });
    }
    finally {
      setIsLoading(false);
    }
    
    setsellectedrowdata([]);
    setCheck(false);
  };

 
 

  return (
    <div className="">
      <div className="rounded-t bg-white dark:bg-dark mb-0 py-1">
  <div className="flex items-center justify-between px-2 md:col-span-3">
    {/* Left Section */}
    <div className="flex items-center">
      <FaShieldAlt size={34} className="" title="Payroll" />
      <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
        Delete Lead Section
      </h1>
    </div>

    {/* Right Section: Back Button */}
    <Button
      variant="print"
      onClick={() => window.history.back()}
      className="ml-auto"
    >
      Back
    </Button>
  </div>
</div>
      <div className="grid grid-cols-12 gap-2  p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={TODATE}
            name="TODATE"
            type={"date"}
            title={"date from"}
            handleInputChange={OneMonthagodate}
          />
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={FROMDATE}
            name="FROMDATE"
            type={"date"}
            title={"date to"}
            handleInputChange={handlecurrentdate}
          />
        </div>
       
        <div className="col-span-12 lg:col-span-1 md:col-span-3 sm:col-span-6 mt-1">
          <Button variant={"save"} className="mt-5" onClick={handleclick}>
            show data
          </Button>
        </div>
      </div>

      <div className="font-bold  text-sm ml-3">
        TOTAL LEADS: {length}
      </div>
      <div className="col-span-12 w-full items-center shadow dark:bg-primary dark:bg-opacity-10">
        <DataTable
          columns={columns}
          data={tabledata}
          onRowDoubleClick={handleRowDoubleClick}
          selectValue="SRNo"
          setsellectedrowdata={setsellectedrowdata}
          height="350px"
          texta="Delete Lead"
          usersoptions={usersoptions}
          users={users}
          handleselectchange={handleselectchange}
          check={check}
          handleapprove={handleapprove}
          handleComp_Code={handleComp_Code}
          exportToExcel={exportToExcel}
        />
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default page;
