"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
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
} from "@/components/ui/dialog2";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import Fselect from "@/components/atoms/Fselect";
import SmallTitle from "@/components/atoms/smallTitle";
import MediumTitle from "@/components/atoms/MediumTitle";
import { truncate } from "fs";
import { useDateRange } from "@/app/hooks/use-date-range";
import { AiOutlineAudit } from "react-icons/ai";


function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      container: "side-alert-container",
      popup: `side-alert-${type}`,
      title: "side-alert-title",
      icon: "side-alert-icon",
    },
  });

  Toast.fire({
    icon: type,
    title: message,
  });
}



interface ProductIssue {
  tran_id: number | null;
  RequestedDate: string | null;
  EmpName: string | null;
  CategoryName: string | null;
  Category: string | null;
  Location: string | null;
  Issued_Asset: string | null;
  IssuedDate: string | null;
  Revoke_Reason: string | null;
  RevokeDate: string | null;
  Revoke_DateTo: string | null;
  SubCategoryName: string | null;
  SubCategory: string | null;
  Available: number | null;
  Description: string | null;
  apr1_name: string | null;
  apr2_name: string | null;
  Appr_1_Rem: string | null;
  Appr_2_Rem: string | null;
  Reason: string | null;
  Quantity: string | null;
  isReturnable: string | null;
  Returnable: string | null;
  srm: string | null;
  Appr1_Qty: string | null;
}
const initialProductIssue: ProductIssue = {
  tran_id: null,
  RequestedDate: null,
  EmpName: null,
  CategoryName: null,
  Category: null,
  Location: null,
  Issued_Asset: null,
  IssuedDate: null,
  Revoke_Reason: null,
  RevokeDate: null,
  Revoke_DateTo: null,
  SubCategoryName: null,
  SubCategory: null,
  Available: null,
  Description: null,
  apr1_name: null,
  apr2_name: null,
  Appr_1_Rem: null,
  Appr_2_Rem: null,
  Reason: null,
  isReturnable: null,
  Quantity: null,
  Returnable: null,
  srm: null,
  Appr1_Qty: null
};


const Approver2 = ({ back }) => {
  const user = useCurrentUser();



  const [filtereddata, setFiltereddata] = useState([]);
  const [quantity, setquantity] = useState([]);
  const [remark, setRemark] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const { toast } = useToast();
  const Router = useRouter();

  const Status = [
    {
      value: 2,
      label: "Pending",
    },
    {
      value: 1,
      label: "Approved",
    },
    {
      value: 0,
      label: "Reject",
    },
  ];
  const [tabledata, setTabledata] = useState([]);

  const columns1 = [
    { Header: "Srno", accessor: "tran_id" },
    {
      Header: "Request Date",
      accessor: "RequestedDate",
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
    { Header: "Employee Name", accessor: "EmpName" },
    { Header: "Type of Asset", accessor: "SubCategoryName" },
    { Header: "Description", accessor: "Description" },
    { Header: "Reason", accessor: "Reason" },
    { Header: "Requested Quantity", accessor: "Quantity", align: "right" },
    { Header: "Approved Quantity", accessor: "Appr1_Qty", align: "right" },
    { Header: "Available Assets", accessor: "Available", align: "right" },
    { Header: "Approver 1", accessor: "apr1_name" },
    { Header: "Approver 1 Remark", accessor: "Appr_1_Rem" },
    { Header: "Approver 2", accessor: "apr2_name" },
    { Header: "Approver 2 Remark", accessor: "Appr_2_Rem" },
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
    status: 2,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [popupdata, setPopupdata] = useState<ProductIssue>(initialProductIssue)

  const [criteria, setCriteria] = useState([]);
  const [check, setCheck] = useState(true);

  const approver = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: `${selectedrowdata.length} Entries Are Selected To Approve`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      //approve button
      const tran_id = selectedrowdata;
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/approveby2forassetIssue`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );

        Swal.fire({
          icon: "success",
          title: `${selectedrowdata.length} Approved Successfully`,
          text: " ...",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
        setIsClicked(true);
        await showdata();
      } catch (err) {
        toast({
          title: `${err.response.data.Message}`,
          variant: "destructive",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
      }
      setIsClicked(false);
    }
  };

  const reject = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: `${selectedrowdata.length} Entries Are Selected To Reject`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setIsClicked(true);
      //reject button
      const tran_id = selectedrowdata;
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/rejectby2forassetIssue`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: `${selectedrowdata.length} Rejected Successfully`,
          text: " ...",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
        await showdata();
      } catch (err) {
        console.log(err);
        toast({
          title: `${err.response.data.Message}`,
          variant: "destructive",
        });
        setCheck(false);
        setRemark(null);
      }
      setIsClicked(false);
    }
  };

  const handleDateChange = (name: any, value: any) => {
    console.log(value, name)
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row) => {
    if (dates.status == 2) {
      setPopupdata(row);
      setIsDialogOpen(true);
    }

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

  function filterByStatus(data, status) {
    return data.filter((item) => item.status_khud_ka == status);
  }
  const showdata = async () => {
    setFiltereddata([]);
    // setTabledata([]);
    setCriteria([]);
    setsellectedrowdata([]);
    setCheck(true)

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
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/viewdiscountapproaldataforassetIssue`,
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
        console.log(result.data, "sksksk");
        setTabledata(result.data);
        setIsClicked(false);
        setCheck(false)
      } catch (err) {
        setCheck(false)

        console.log(err);
        setIsClicked(false);
      }
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };


  const handleInputChange1 = (name, value) => {
    setPopupdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };


  const Updateqty = async () => {
    setIsClicked(true);
    console.log(popupdata.Appr1_Qty, popupdata.Quantity, "popupdata.Quantity")

    if (parseFloat(popupdata.Appr1_Qty) > parseFloat(popupdata.Quantity)) {
      showSideAlert("Approved Quantity Cannot Be Greater Than Requested Quantity", "Oops...");
      return
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/UpdateQtyIssue`,
        {
          Quantity: popupdata.Appr1_Qty,
          UTD: popupdata.tran_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      setIsClicked(false);
      await showdata();
      setIsDialogOpen(false)

    } catch (err) {
      console.log(err);
    }
    //show branch
  };


  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4 justify-between">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                <AiOutlineAudit size={34} className=""/>
                <div className="uppercase">Asset Issue APPROVER GRID</div>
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
          <div className="md:col-span-2 mt-5">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>
          {dates.status == 2 && (
            <div className="md:col-span-3 px-4 text-yellow font-bold">
              {tabledata?.length} - Pending Entries
            </div>
          )}
          {dates.status == 0 && (
            <div className="md:col-span-3 px-4 text-exit font-bold">
              {tabledata?.length} - Rejected Entries
            </div>
          )}
          {dates.status == 1 && (
            <div className="md:col-span-3 px-4 text-save font-bold">
              {tabledata?.length} - Approved Entries
            </div>
          )}

          <div className="md:col-span-12">
            <DataTable
              status={dates.status}
              columns={columns1}
              check={check}
              selectValue="tran_id"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked}
              handlereject={reject}
              handleapprove={approver}
              remark={remark}
              handleRemark={handleRemark}
            />
          </div>
          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>

      {dates.status == 2 && (<div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-[500px] max-w-screen-md xs:h-[400px] bg-off dark:bg-dark ">
            <DialogHeader>
              <DialogTitle className="text-center">
                <SmallTitle text="Update Qunatity" />
              </DialogTitle>
              <DialogDescription>
                <div className="grid grid-cols-12 text-lg h-full p-3">
                  <div className=" lg:col-span-12 md:col-span-12 col-span-12 ">
                    <Ainput
                      type="text"
                      title="REQUESTED QUANTITY"
                      name="name"
                      value={popupdata.Quantity}
                      handleInputChange={handleInputChange1}
                      disabled={true}
                    />
                  </div>
                  <div className=" lg:col-span-12 md:col-span-12 col-span-12 ">
                    <Ainput
                      type="text"
                      title="APPROVED QUANTITY"
                      name="Appr1_Qty"
                      value={popupdata.Appr1_Qty}
                      handleInputChange={handleInputChange1}
                    />
                  </div>
                </div>
                <div className="lg:col-span-12 md:col-span-12 col-span-12 w-full flex justify-center mt-4">
                  <Button variant={"save"} onClick={Updateqty}>
                    Update
                  </Button>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      )}
    </div>
  );
};

export default Approver2;
