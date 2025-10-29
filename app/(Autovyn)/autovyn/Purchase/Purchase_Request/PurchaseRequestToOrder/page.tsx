"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable1 from "./approvertable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import FileViewer from "@/components/atoms/FileviewerBank";
import { IoCart } from "react-icons/io5";

const Approver2 = ({ back }) => {
  const [remark, setRemark] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter();

  const [tabledata, setTabledata] = useState([]);

  const columns1 = [
    { Header: "Srno", accessor: "tran_id" },
    {
      Header: "Order Date", accessor: "Req_Date",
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
    { Header: "PR Number", accessor: "PrNumber" },
    { Header: "Asset Category", accessor: "Asset_Name" },
    { Header: "SubCategory", accessor: "SubcategoryName" },
    { Header: "Description", accessor: "Item_Description" },
    { Header: "Quantity", accessor: "Quantity" },
    { Header: "Unit Price", accessor: "Unit_Price" },
    { Header: "Total Price", accessor: "Total_price" },
    { Header: "Requested By", accessor: "RequestedBy" },
    { Header: "Location", accessor: "branch_name" },
    { Header: "Preferred Quotation", accessor: "PreferedQuotationName" },
    {
      Header: "Quotation1",
      Cell: ({ row }) => {
        const { Quotation1 } = row.original; // Access SMBPath directly from the row data
        return Quotation1 ? (
          <div className="">
            <FileViewer
              fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${Quotation1}`}
            />
          </div>
        ) : null; // Don't render anything if SMBPath is missing
      },
    },
    {
      Header: "Quotation2",
      Cell: ({ row }) => {
        const { Quotation2 } = row.original; // Access SMBPath directly from the row data
        return Quotation2 ? (
          <div className="">
            <FileViewer
              fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${Quotation2}`}
            />
          </div>
        ) : null; // Don't render anything if SMBPath is missing
      },
    },
    {
      Header: "Quotation3",
      Cell: ({ row }) => {
        const { Quotation3 } = row.original; // Access SMBPath directly from the row data
        return Quotation3 ? (
          <div className="">
            <FileViewer
              fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${Quotation3}`}
            />
          </div>
        ) : null; // Don't render anything if SMBPath is missing
      },
    },
    {
      Header: "Quotation4",
      Cell: ({ row }) => {
        const { Quotation4 } = row.original; // Access SMBPath directly from the row data
        return Quotation4 ? (
          <div className="">
            <FileViewer
              fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${Quotation4}`}
            />
          </div>
        ) : null; // Don't render anything if SMBPath is missing
      },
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

  function getDateOneMonthAgo() {
    const currentDate = new Date();
    currentDate.setMonth(currentDate.getMonth() - 1); // Subtract one month
    return currentDate.toISOString().split("T")[0];
  }

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [popupdata, setPopupdata] = useState([]);
  const [dateRange, setDateRange] = useDateRange()
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || getDateOneMonthAgo(),
    DATE_TO: dateRange.to || currentDate,
    branch: user?.branch,
    status: 0,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([])
  const [branch, setBranch] = useState([]);
  const [check, setCheck] = useState(true);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const router = useRouter();
  const doubleclicked = async (row) => {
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
          `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseRequestToOrderView`,
          {
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            loc_code: dates?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        console.log(result);
        setTabledata(result.data);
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


  const CreatePO = async () => {
    const LnkingUTD = selectedrowdata.map((row) => row.id).join(",");
    console.log(LnkingUTD, 'komalnuwalll')
    router.push(
      `/autovyn/Purchase/Purchase_Order/purchaseorder?LnkingUTD=${LnkingUTD}`
    );
  }

  const RejectPO = async()=>{
    if (dates.branch == "") {
      toast({
        title: `Please Select Branch`,
        variant: "destructive",
      });
    } else {
      
 
      // setIsClicked(true);
     

      }
      try {
        const LnkingUTD = selectedrowdata.map((row) => row.id).join(",");
        console.log(LnkingUTD, 'komalnuwalll')
        const confirmed = await Swal.fire({
          icon: "info",
          title: `Reject Puchase Order`,
          text: `Do You Want To Reject the PO?`,
          confirmButtonText: "Yes",
          cancelButtonText: "No",
          showCancelButton: true,
        });
        if (confirmed.isConfirmed) {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/RejectPurchaseRequest`,
          {
            LnkingUTD: LnkingUTD
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        console.log(result);
        toast({
          title: `${result.data.message}`,
          variant: "default",
        });
        await showdata()
        setIsClicked(false);
      }
     } catch (err) {
        console.log(err);
        toast({
          title: `${err.data.message}`,
          variant: "destructive",
        });
        setIsClicked(false);
      }
    }

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                  <IoCart size={38} className="-mt-1" title="Purchase" />
                <div>PURCHASE REQUEST TO ORDER</div>
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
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
          {/* <div className="md:col-span-3">
            <SelectSearch
              title={"status"}
              options={Status}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div> */}
          <div className="md:col-span-2 mt-6">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>
          <div className="md:col-span-12">
            <DataTable1
              columns={columns1}
              check={check}
              selectValue="tran_id"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              onRowDoubleClick={doubleclicked}
              CreatePurchase={CreatePO}
              RejectPurchase={RejectPO}
            />
          </div>

          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div>
  );
};

export default Approver2;
