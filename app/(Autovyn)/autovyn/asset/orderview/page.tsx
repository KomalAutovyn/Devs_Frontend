"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "../assetview/_reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useDateRange } from "@/app/hooks/use-date-range";
import { AiOutlineAudit } from "react-icons/ai";



const Status = [
  { value: 1, label: 'Pending' },
  { value: 2, label: 'Issued' },

]

const Approver2 = () => {
  const [filtereddata, setFiltereddata] = useState([]);
  const [remark, setRemark] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();
  const router = useRouter();
  const { toast } = useToast();

  //   const Status = [
  //     {
  //       value: 2,
  //       label: "Pending",
  //     },
  //     {
  //       value: 1,
  //       label: "Approved",
  //     },
  //     {
  //       value: 0,
  //       label: "Reject",
  //     },
  //   ];
  const [tabledata, setTabledata] = useState([]);

  const columns1 = [
    { Header: "SRNo.", accessor: "UTD" },
    { Header: "Transfer Number", accessor: "PoNumber" },
    {
      Header: "Transfer Date",
      accessor: "Req_Date",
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
    { Header: "Branch From", accessor: "branch_name" },
    { Header: "Asset Category", accessor: "Asset_Name" },
    { Header: "Quantity", accessor: "Quantity", align: "right" },
    { Header: "Total Items", accessor: "Total_Items", align: "right" },

  ];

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

  const [dateRange, setDateRange] = useDateRange()
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || todayOneMonthBackDate,
    DATE_TO: dateRange.to || currentDate,
    branch: user?.branch,
    status: 1,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [check, setCheck] = useState(true);

  const handleDateChange = (name: any, value: any) => {
    if (name == "status") {
      setFiltereddata([]);
      setIsClicked(true)
      setFiltereddata(filterData(tabledata, value));
      setIsClicked(false)
    }
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const doubleclicked = (row) => {
    router.push(`/autovyn/asset/branchtransfer?UTD=${row.UTD}`);
  };
  const api = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      setBranch(result.data.branch);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };
  useEffect(() => {
    api();
    showdata();
  }, []);

  function filterData(dataArray, status) {
    if (status == "1") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.Issued === null);
    } else if (status == "2") {
      return dataArray.filter((item) => item.Issued !== null);
    } else return dataArray
  }

  const showdata = async () => {
    setFiltereddata([]);
    setsellectedrowdata([]);

    if (dates.branch == "") {
      toast({
        title: `Please Select Branch`,
        variant: "destructive",
      });
    } else if (dates.status == "") {
      toast({
        title: `Please Select Status`,
        variant: "destructive",
      });
    } else {
      setIsClicked(true);
      try {
        console.log('poopo')
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/viewpurchaserequests`,
          {
            username: user?.name,
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            loc_code: dates?.branch,
            status: dates.status,
            Appr_Code: user?.EMPCODE,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        console.log(result.data, "viewpurchaserequests")
        setTabledata(result.data);
        setFiltereddata(filterData(result.data, dates.status))
        setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    }
  };


  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4 justify-between">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                <AiOutlineAudit size={34} className="" />
                <div>VIEW ASSET TRANSFER ORDERS</div>
              </div>
              <Button
                variant={"print"}
                onClick={() => window.history.back()}
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-3">
            <SelectSearch
              title="branch"
              options={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch?.toString()}
              isSelectAll={true}
            />
          </div>
          <div className="md:col-span-3">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>
          <div className="md:col-span-2 mt-6">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>

          <div className="md:col-span-12">
            <DataTable
              status={dates.status}
              columns={columns1}
              check={check}
              selectValue="UTD"
              data={filtereddata}
              setsellectedrowdata={setsellectedrowdata}
              height="450px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked}
            />
          </div>



        </div>
      </div>
    </div>
  );
};

export default Approver2;
