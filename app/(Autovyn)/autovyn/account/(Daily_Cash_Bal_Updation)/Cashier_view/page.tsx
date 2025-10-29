"use client";
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Swal from "sweetalert2";
import AinputDate from "@/components/atoms/dateInput";
import { MdAccountCircle } from "react-icons/md";

export default function page() {
  const [tabledata, setTabledata] = useState([]);
  const [subtabledata, setSubTabledata] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [rowata, setRowdata] = useState({
    color_name: "",
  });
  const columns = [
    {
      Header: "Acnt Date",
      accessor: "Acnt_Date",
      Cell: ({ value }) => {
        const date = new Date(value);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-based
        const year = date.getFullYear();
        return <div>{`${day}-${month}-${year}`}</div>;
      },
    },
    {
      Header: "Opening Balance",
      accessor: "Opening_Bal",
      Cell: ({ value }) => (
        <div className="text-right">
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
          }).format(value)}
        </div>
      ),
    },
    {
      Header: "Cash Receipt",
      accessor: "Cash_Receipt",
      Cell: ({ value }) => (
        <div className="text-right">
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
          }).format(value)}
        </div>
      ),
    },
    {
      Header: "Cash Payment",
      accessor: "Cash_Payment",
      Cell: ({ value }) => (
        <div className="text-right">
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
          }).format(value)}
        </div>
      ),
    },

    {
      Header: "Physical Balance",
      accessor: "Physical_Bal",
      Cell: ({ value }) => (
        <div className="text-right">
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
          }).format(value)}
        </div>
      ),
    },
    {
      Header: "Closing Balance",
      accessor: "Closing_Bal",
      Cell: ({ value }) => (
        <div className="text-right">
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
          }).format(value)}
        </div>
      ),
    },
    {
      Header: "Cash Short/Excess",
      accessor: "Cash_Short",
      Cell: ({ value }) => (
        <div className="text-right">
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
          }).format(value)}
        </div>
      ),
    },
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
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    showapi();
  }, []);
  const user = useCurrentUser();

  const showapi = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/cash_sheet/getreport`,
        {
          loc_code: user?.branch,
          dateFrom: dates?.DATE_FROM,
          dateTo: dates?.DATE_TO,
          user_code: user?.id,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result.data, "result.dataresult.data");
      if (result.data.Status == "true") {
        setTabledata(result.data.Result);
      } else {
        Swal.fire({
          icon: "info",
          title: "Info!",
          text: "There is no data between these dates.",
        });
        setTabledata([]);
      }
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const router = useRouter();

  const handleBack = () => {
    history.back();
  };

  //   const extractDatePart = (dateTime) => {
  //     if (dateTime === "1900-01-01T00:00:00.000Z") {
  //         return "";
  //     }
  //     const date = new Date(dateTime);
  //     const day = String(date.getDate()).padStart(2, '0');
  //     const month = String(date.getMonth() + 1).padStart(2, '0');
  //     const year = date.getFullYear();
  //     return `${day}-${month}-${year}`;
  // };;

  const onRowDoubleClick = async (row: any) => {
    console.log(row, "row");
    showapi1(row.Acnt_Date);
    setIsDialogOpen(true);
    setRowdata(row);
  };

  const showapi1 = async (date) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/cash_sheet/getupdatedreport`,
        {
          loc_code: user?.branch,
          user_code: user?.id,
          acnt_date: date,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result.data, "result.dataresult.data");
      if (result.data.Status == "true") {
        setSubTabledata(result.data.Result);
      } else {
        setSubTabledata([]);
      }
    } catch (error) {
      console.error("Error", error);
    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center px-1 font-medium text-base lg:text-xl text-pretty uppercase">
                <MdAccountCircle
                  size={28}
                  className="mr-2 text-gray-700 dark:text-gray-300"
                />
                <div className="ml-1">Cashier View</div>
              </div>
              <div className="mt-2 sm:mt-0">
                {/* <Button variant="print" onClick={()=>{console.log(user)}} >user </Button> */}
                {/* <Button variant="print" onClick={emailsend} >check</Button> */}
                <Button variant="print" onClick={handleBack}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
          <div className="md:col-span-4 lg:col-span-2 col-span-12">
            <AinputDate
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-4 lg:col-span-2 col-span-12">
            <AinputDate
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2 lg:col-span-2 col-span-2 lg:mt-5 md:mt-5 mt-2">
            <Button
              variant={"save"}
              className="mt-1"
              color="primary"
              onClick={showapi}
            >
              show
            </Button>
          </div>
          <div className="col-span-12">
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
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop bg-off  max-w-screen-xl xs:h-auto  overflow-y-scroll">
          <DialogHeader>
            <DialogTitle className="mt-2 ml-3 flex ">
              {" "}
              <DialogTitle>
                How many times this entry has been updated on this date
              </DialogTitle>
            </DialogTitle>
            <hr className="bg-body-color mx-2" />
            <DialogDescription>
              <div
                style={{ maxHeight: "500px", overflowY: "scroll" }}
                className="grid grid-cols-12  gap-2 p-4"
              >
                <div className="col-span-12">
                  <DataTable
                    columns={columns}
                    data={subtabledata}
                    onRowDoubleClick={() => {}}
                    filterPosition="FilterData"
                    numericFilterColumns={[]}
                  />
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      {/* <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop bg-off  max-w-screen-md xs:h-auto  overflow-y-scroll">
          <DialogHeader>
            <DialogTitle className="mt-2 ml-3 flex "> <DialogTitle>Cash Sheet Report</DialogTitle></DialogTitle>
            <hr className="bg-body-color mx-2"/>
            <DialogDescription>
              <div style={{ maxHeight: "500px", overflowY: "scroll" }} className="grid grid-cols-12  gap-2 p-4">
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Acnt Date: {extractDatePart(rowata?.Acnt_Date)}
                </div>
               <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Opening Balance : {(rowata?.Opening_Bal)}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Cash Receipt : {rowata.Cash_Receipt}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                 Cash Payment: {extractDatePart(rowata.Cash_Payment)}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Closing Balance: {rowata?.Closing_Bal}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                 Physical Balance : {rowata.Physical_Bal}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                 Cash Short/Excess : {rowata?.Cash_Short}
                </div>
              
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog> */}

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
