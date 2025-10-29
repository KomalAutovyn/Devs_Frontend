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
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import Fselect from "@/components/atoms/Fselect";
import { useDateRange } from "@/app/hooks/use-date-range";
import { IoCart } from "react-icons/io5";

const Approver2 = ({ back }) => {
  const [filtereddata, setFiltereddata] = useState([]);
  const [remark, setRemark] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isClicked, setIsClicked] = useState(false)
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter()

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
    { Header: "Srno", accessor: "UTD" },
    { Header: "PO Number", accessor: "PoNumber" },
    { Header: "Location", accessor: "branch_name" },
    { Header: "Vendor Name", accessor: "vendor" },
    { Header: "Department Name", accessor: "DepartmentName" },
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
    { Header: "Total Amount", accessor: "Total_Price", align: "right" },
    { Header: "Asset Category", accessor: "Asset_Name" },
    { Header: "Number of Items", accessor: "Total_Items" },
    { Header: "Requested By", accessor: "srm_name" },
    { Header: "City", accessor: "City" },
    { Header: "State", accessor: "State" },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-1  ${row.original.APPR_1_STAT == 1
              ? "border-save"
              : row.original.APPR_1_STAT == 0
                ? "border-exit"
                : "border-yellow"
            }`}
        >
          {row.original.apr1_name}
        </div>
      ),
    },
    { Header: "Approver1 Remark", accessor: "Appr_1_Rem" },
    {
      Header: "Approver 2",
      accessor: "apr2_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-1  ${row.original.APPR_2_STAT == 1
              ? "border-save"
              : row.original.APPR_2_STAT == 0
                ? "border-exit"
                : "border-yellow"
            }`}
        >
          {row.original.apr2_name}
        </div>
      ),
    },
    { Header: "Approver2 Remark", accessor: "Appr_2_Rem" },
    {
      Header: "Approver 3",
      accessor: "apr3_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-1  ${row.original.APPR_3_STAT == 1
              ? "border-save"
              : row.original.APPR_3_STAT == 0
                ? "border-exit"
                : "border-yellow"
            }`}
        >
          {row.original.apr3_name}
        </div>
      ),
    },
    { Header: "Approver3 Remark", accessor: "Appr_3_Rem" },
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
    branch: user?.branch,
    status: 2,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [popupdata, setPopupdata] = useState([]);

  const [check, setCheck] = useState(true);

  const approver = async () => {
    const confirmed = await Swal.fire({
      icon: 'warning',
      title: `${selectedrowdata.length} Entries Are Selected To Approve`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: 'OK',
      cancelButtonText: 'Cancel',
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      //approve button
      const tran_id = selectedrowdata;
      console.log(tran_id, "tranid")
      setIsClicked(true)
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/asset/approveby2`,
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
        setIsClicked(true)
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
      setIsClicked(false)
    }
  };
  const reject = async () => {
    const confirmed = await Swal.fire({
      icon: 'warning',
      title: `${selectedrowdata.length} Entries Are Selected To Reject`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: 'OK',
      cancelButtonText: 'Cancel',
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setIsClicked(true)
      //reject button
      const tran_id = selectedrowdata;
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/asset/rejectby2`,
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
      setIsClicked(false)
    }

  };

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const doubleclicked = async (row) => {
    setIsClicked(true)
    if (row.UTD) {
      try {
        const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/Asset/purchaseorderdtl`, {
          UTD: row.UTD
        },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
              token: user?.email
            },
          })
        setIsClicked(false)
        setPopupdata(result.data)
      } catch (err) {
        setIsClicked(false)

        console.log(err)
      }
    }
    setIsDialogOpen(true);

  };
  const api = async () => {
    setIsClicked(true)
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
            token: user?.email
          },
        }
      );
      setBranch(result.data.branch);
      setIsClicked(false)
    } catch (err) {
      console.log(err)
    }
    //show branch
  };
  useEffect(() => {
    api();
    showdata()
  }, []);


  const showdata = async () => {
    setsellectedrowdata([])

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
      setIsClicked(true)
      setCheck(true)

      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/viewpurchaseorders`,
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
        setTabledata(result.data);
        console.log(result.data, "result.data")
        setIsClicked(false)
        setCheck(false)

      } catch (err) {
        console.log(err);

        setCheck(false)

        setIsClicked(false)
      }
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4  justify-between">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
              <IoCart size={38} className="-mt-1" title="Purchase" />
                <div>PURCHASE APPROVER GRID</div>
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
          <div className="md:col-span-12">
            <DataTable
              status={dates.status}
              columns={columns1}
              check={check}
              selectValue="UTD"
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
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-xl xs:h-[500px]" >
              <DialogHeader>
                <DialogTitle>
                  Order Details
                </DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-12 w-full h-full text-xs lg:text-sm items-start overflow-auto">
                    <table className="col-span-12 table-auto w-full uppercase text-xs font-bold shadow rounded-lg">
                      <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                        <tr className="border-b border-body-color">
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">Product Code</th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">Subcategory</th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">Description</th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">HSN</th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">UOM</th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">Quantity</th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">Unit Price</th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">Dise Per(%)</th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">Total Price</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white">
                        {popupdata && popupdata.map((vendor, index) => (
                          <tr key={index} className="hover:bg-grey cursor-pointer">
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">{vendor.Product_Code}</td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">{vendor.SubCategory}</td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">{vendor.Item_Description}</td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">{vendor.HSN}</td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">{vendor.Uom}</td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">{vendor.Quantity}</td>
                            <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">{vendor.Unit_Price}</td>
                            <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">{vendor.Discount}</td>
                            <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">{vendor.Total_Price}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div >
  );
};

export default Approver2;
