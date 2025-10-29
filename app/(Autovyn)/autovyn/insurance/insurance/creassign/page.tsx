"use client";
import { Button } from "@/components/ui/button";
import Ainput from "../../Input";
import React, { useEffect, useState } from "react";
import { FaShieldAlt, FaUsers } from "react-icons/fa";
import DataTable from "./_approvaltable";
import { useToast } from "@/components/ui/use-toast";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import SelectSearch from "../../Select";
import { useDebounce } from "use-debounce";
import Fselect from "@/components/atoms/Fselectuser";
import { useDateRange } from "@/app/hooks/use-date-range";

const columns = [
  { Header: "Sr.", accessor: "SRNo" },
  { Header: "Policy No", accessor: "Policy_No" },
  { Header: "Customer Name", accessor: "Customer_Name" },
  { Header: "CRENAME", accessor: "CRE_NAME" },
  {
    Header: "Policy Due",
    accessor: "Policy_Due",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Registration No", accessor: "Registration_No" },
  { Header: "Chassis No", accessor: "Chassis_No" },
  { Header: "Engine No", accessor: "Engine_No" },
  { Header: "Year of Manufacture", accessor: "Year_Manufacture" },
  { Header: "Policy Renewal Type", accessor: "Policy_Ren_Type" },
  { Header: "Sub Model", accessor: "Sub_Model" },
];
const statusoptions = [
  { value: "2", label: "Pending" },
  { value: "1", label: "Assigned" },
];

const PolicyRenTypeoption = [
  {
    label: "Insurance Renewal -1st Year",
    value: "Insurance Renewal -1st Year",
  },
  {
    label: "Insurance Renewal -2nd Year",
    value: "Insurance Renewal -2nd Year",
  },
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
  function filterData(dataArray, status) {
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
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/fetchData`,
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
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      setTabledata(response?.data.result);
      setLength(response?.data.length)
      try {
        const result = await axios.get(
          `${process.env.NEXT_PUBLIC_URL}/insurance/findallCre`,
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
            params: {
              branch: user?.branch,
            },
          }
        );
        setUsersOptions(result.data.result);
        setCRE(result.data.result);
      } catch (err) {
        console.log(err);
      }
    } catch (err) {
      console.log(err);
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
            `${process.env.NEXT_PUBLIC_URL}/insurance/findanywithcre`,
            {
              compCode: compCode,
              username: user?.name,
              branch: user?.branch
            },
            {
              headers: {
                compcode: user?.Comp_Code,name:user?.name,
              },
            }
          );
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
  const handleComp_Code = (e) => {
    setCompCode(e.target.value);
  };

  const handleRowDoubleClick = (rowData: LoanDetails) => {

  };
  const handleselectchange = (name: string, value: number) => {
    setUsers(value);
  };
  function updateTableData(tableData, newData) {
    const updatedTableData = tableData.map((entry) => {
      const updatedEntry = newData.find(
        (newEntry) => newEntry.SRNo === entry.SRNo
      );
      return updatedEntry ? updatedEntry : entry;
    });

    // Add any new entries that weren't in the original tableData
    newData.forEach((newEntry) => {
      if (!updatedTableData.find((entry) => entry.SRNo === newEntry.SRNo)) {
        updatedTableData.push(newEntry);
      }
    });

    return updatedTableData;
  }
  const handleapprove = async () => {
    setCheck(true);
    const UTDArray = selectedrowdata?.map((item) => item.id);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/addcrecode`,
        {
          SRNo: UTDArray,
          Cre_Code: users,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: "Successfully Assign To CRE",
        variant: "default",
      });
      const data = updateTableData(tabledata, result.data);
      setTabledata(data);
      setFilter(filterData(data, status));
    } catch (err) {
      console.log(err);
      toast({
        title: "Error in Assigning",
        variant: "destructive",
      });
    }
    setsellectedrowdata([]);
    setCheck(false);
  };

  function filterData1(dataArray, Policy_Ren_Type) {
    if (Policy_Ren_Type === "Insurance Renewal -1st Year") {
      return dataArray.filter(
        (item) => item.Policy_Ren_Type === "Insurance Renewal -1st Year"
      );
    } else if (Policy_Ren_Type === "Insurance Renewal -2nd Year") {
      return dataArray.filter(
        (item) => item.Policy_Ren_Type !== "Insurance Renewal -1st Year"
      );
    } else {
      return dataArray; // If the value is neither 1st nor 2nd year, return all data
    }
  }

  function filterData2(dataArray, CRE_NAME) {
    return dataArray.filter((item) => item.CRE_NAME === CRE_NAME);
  }
  const handleselectchange1 = (name: string, value: number) => {
    setPolicyRenType(value);
    let filteredData = filterData1(tabledata, value);
    if (CREName) {
      filteredData = filterData2(filteredData, CREName);
    }
    setFilter(filteredData);
  };

  const handleselectchange2 = (name: string, value: number) => {
    setCREName(value);
  };

  return (
    <div className="">
    <div className="rounded-t bg-white dark:bg-dark mb-0 py-1">
  <div className="flex items-center justify-between w-full px-2 md:col-span-3">
    {/* Left side: Icon + Title */}
    <div className="flex items-center">
      <FaShieldAlt size={34} />
      <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
        Assign CRE
      </h1>
    </div>

    {/* Right side: Back button */}
    <Button variant="print" onClick={() => window.history.back()}>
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
        <div className="col-span-12 md:col-span-3 sm:col-span-6">
          <SelectSearch
            title={"Renewal Type"}
            options={PolicyRenTypeoption}
            name={"Policy_Ren_Type"}
            selectedValue={PolicyRenType}
            handleInputChange={handleselectchange1}
          />
        </div>
        <div className="col-span-12 md:col-span-3 sm:col-span-6">
          <Fselect
            name="CRE_NAME"
            option={CRE}
            handleInputChange={handleselectchange2}
            title={"Cre Name"}
            errorMsg={!CRE?.length ? "No options Found" : ""}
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
          texta="Assign To CRE"
          usersoptions={usersoptions}
          users={users}
          handleselectchange={handleselectchange}
          check={check}
          handleapprove={handleapprove}
          handleComp_Code={handleComp_Code}
          exportToExcel={exportToExcel}

        />
      </div>
    </div>
  );
};

export default page;
