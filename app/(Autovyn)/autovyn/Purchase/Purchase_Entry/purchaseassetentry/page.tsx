"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import { useDateRange } from "@/app/hooks/use-date-range";
import { IoCart } from "react-icons/io5";

const Approver2 = ({ back }) => {
  const [remark, setRemark] = useState(null);
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter();


  const [tabledata, setTabledata] = useState([]);
  const [Branch, setBranch] = useState([]);
  const columns1 = [
    { Header: "Srno", accessor: "UTD" },
    { Header: "Po Number", accessor: "PoNumber" },
    {
      Header: "Voucher Date", accessor: "Voucher_Date",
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
    { Header: "Product Code", accessor: "CODE" },
    { Header: "Invoice No", accessor: "Invoice_No" },
    { Header: "Item Description", accessor: "Description" },
    { Header: "Asset Category", accessor: "CATEGORY" },
    { Header: "Asset SubCategory", accessor: "SubCategory" },
    { Header: "Location", accessor: "Location" },
    { Header: "HSN CODE", accessor: "HSN_CODE" },
    { Header: "Quantity", accessor: "Quantity" },
    { Header: "Assign Quantity", accessor: "AVAILABLE" },
    {
      Header: "Action",
      accessor: "act_out_time",
      Cell: ({ row }) => {
        const { Quantity, AVAILABLE, UTD, IsMaintain } = row.original;

        if (Quantity > AVAILABLE) {
          console.log(Quantity, AVAILABLE, "sksksk")
          return <button
            className={`uppercase ${IsMaintain ? 'bg-primary' : 'bg-save'} justify-center  font-bold text-xs items-center rounded-md text-white  px-6 py-1.5  transition-transform transform hover:-rotate-1 hover:scale-105`}
            onClick={() => doubleclicked(UTD, IsMaintain)}>{IsMaintain ? "Add Asset" : 'Add Quantity'}</button >;
        }
      },
      align: "center"
    },
    { Header: "Unit price", accessor: "Rate" },
    { Header: "Total Amount", accessor: "Inv_Amt" },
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

  function getDateOneMonthAgo() {
    const currentDate = new Date();
    currentDate.setMonth(currentDate.getMonth() - 1); // Subtract one month
    return currentDate.toISOString().split("T")[0];
  }

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());

  const [dateRange, setDateRange] = useDateRange()
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || getDateOneMonthAgo(),
    DATE_TO: dateRange.to || currentDate,
    Location: user?.branch,
    status: 2,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [check, setCheck] = useState(true);





  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const router = useRouter();

  const doubleclicked = async (UTD, IsMaintain) => {
    if (IsMaintain) {
      setIsClicked(true)
      router.push(`/autovyn/asset/assetview?UTD=${UTD}`);
      setIsClicked(false)
    } else {
      console.log("skssk")
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/AddQtyToProducthistory`,
          {
            username: user?.name,
            UTD: UTD,
            loc_code: dates?.Location,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        await showdata()
        setIsClicked(false);
        toast({
          title: `Quantity Added Successfully`,
          variant: "default",
        });
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    }
  };
  const doubleclicked1 = async (UTD) => {

  }


  useEffect(() => {
    showdata();
  }, []);



  const showdata = async () => {
    setsellectedrowdata([]);

    if (dates.branch == "") {
      toast({
        title: `Please Select Branch`,
        variant: "destructive",
      });
    } else {
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/ManagerView`,
          {
            username: user?.name,
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            loc_code: dates?.Location,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        console.log(dates, "data");
        setTabledata(result.data.Result);
        console.log(result.data, "result.data");
        setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };


  const branchapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      )
      setBranch(result.data.branch);
    } catch (error) {
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    branchapi()
  }, []);
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4 justify-between">
              <div className="flex gap-x-2 font-semibold text-base  lg:text-xl text-pretty uppercase items-center ">
              <IoCart size={38} className="-mt-1" title="Purchase" />
                <div>Purchase Entry MANAGER VIEW</div>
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
          <div className="md:col-span-6 lg:col-span-2 sm:col-span-12">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-6 lg:col-span-2 sm:col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-6 lg:col-span-3 sm:col-span-12 xl:col-span-3">
            <SelectSearch
              title={"Location"}
              options={Branch}
              name="Location"
              isSelectAll
              selectedValue={dates.Location?.toString()}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-6 lg:col-span-2 sm:col-span-12 mt-6">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>
          <div className="md:col-span-12">
            <DataTable
              columns={columns1}
              check={check}
              selectValue="UTD"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked1}
              remark={remark}
              handleRemark={handleRemark}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>

          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div>
  );
};

export default Approver2;
