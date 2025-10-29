"use client";
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import { FaClipboardCheck } from "react-icons/fa";

export default function page() {
  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const columns = [
    { Header: "Tran_id", accessor: "Tran_id" },
    { Header: "Cust_Id", accessor: "Cust_Id" },
    { Header: "DMS_Inv", accessor: "DMS_Inv" },
    {
      Header: "Invoice Date",
      accessor: "Invoice_Date",
      Cell: ({ value }) => formatDate(value),
    },
    { Header: "Customer Name", accessor: "Customer_Name" },
    { Header: "VIN No", accessor: "VIN" },
    { Header: "Model Name", accessor: "Model_Name" },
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

  const [isLoading, setIsLoading] = useState(false);
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: currentDate,
    DATE_TO: currentDate,
  });

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    ShowData();
  }, []);

  const ShowData = async () => {
    setIsLoading(true);
    console.log(dates, "date");

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/RtoApi/RtoView`,
        {
          Loc_code: user?.branch,
          DateFrom: dates?.DATE_FROM,
          DateTo: dates?.DATE_TO,
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );

      console.log(result, "ViewData");
      setTabledata(result?.data?.data);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const router = useRouter();
  const onRowDoubleClick = async (row: any) => {
    const encodedId = btoa(row?.Tran_id?.toString()); // encode to base64
    console.log(encodedId, "encodedId");
    router.push(`/autovyn/preSales/RTO?Tran_id=${encodedId}`);
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                 <FaClipboardCheck size={30} className="" title="Presale" />
                <div className="ml-2">RTO VIEW</div>
              </div>
              <div className="mt-2 sm:mt-0">
                <Button
                  variant={"print"}
                  onClick={() => {
                    history.back();
                  }}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
          <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="lg:col-span-1 md:col-span-2 lg:mt-5 mt-2 md:mt-5">
            <Button
              variant={"save"}
              className="mt-1 w-full"
              color="primary"
              onClick={ShowData}
            >
              show
            </Button>
          </div>
          <div className="col-span-12 lg:col-span-7 md:col-span-6 sm:col-span-6 font-bold px-4"></div>
          <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4">
            Total Rows :- {tabledata.length}
          </div>
          <div className="col-span-12 -mt-0 md:-mt-11">
            <DataTable
              columns={columns}
              data={tabledata}
              onRowDoubleClick={onRowDoubleClick}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
