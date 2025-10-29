"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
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
  const [vendorDetails, setVendorDetails] = useState(null);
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
    { Header: "Asset Category", accessor: "Asset_Name" },
    // { Header: "SubCategory", accessor: "Item" },
    { Header: "Item Description", accessor: "Item_Description" },
    { Header: "Quantity", accessor: "Quantity", align: "right" },
    // { Header: "Issue Quantity", accessor: "Issue_Quantity", align: "right" },
    { Header: "Total Items", accessor: "Total_Items", align: "right" },
    { Header: "Branch From", accessor: "FromBranch", align: "right" },
    { Header: "Branch To", accessor: "ToBranch", align: "right" },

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
  const doubleclicked = async (row) => {
    router.push(`/autovyn/asset/branchtransfer?UTD=${row.UTD}&Req=1`);
  };

  const itemdetl = async (row) => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/viewItemDtl`,
        {
          UTD: row.UTD
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, 'result.data');
      setVendorDetails(result.data);
    } catch (err) {
      console.log(err);
    } finally {
      setIsClicked(false);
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

  function filterData(dataArray, status) {
    console.log(dataArray, 'dataArray')
    if (status == "1") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.IsIssued === null);
    } else if (status == "2") {
      return dataArray.filter((item) => item.IsIssued !== null);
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
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/viewBranchequests`,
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
        console.log(result.data, 'viewBranchequests')
        setTabledata(result.data);
        setFiltereddata(filterData(result.data, dates.status))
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


  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4 justify-between">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                <AiOutlineAudit size={34} className="" />
                <div>VIEW REQUEST ORDERS</div>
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
          className="grid grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="lg:col-span-2 md:col-span-6 sm:col-span-12">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 sm:col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 sm:col-span-12">
            <SelectSearch
              title="branch"
              options={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch?.toString()}
              isSelectAll={true}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 sm:col-span-12">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 sm:col-span-12 mt-6">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>

          <div className="col-span-12">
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
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
          <div className="col-span-12 mt-2 items-center">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="w-full max-w-screen-lg xs:h-[600px] bg-off dark:bg-input p-3">
                <DialogHeader>
                  <DialogTitle>Item Details</DialogTitle>
                  <hr className="bg-body-color " />
                  <DialogDescription>
                    <div className="grid grid-cols-1 gap-4 p-4">
                      <div className="overflow-y-scroll h-96 no-visible-scrollbar">
                        <table className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2">
                          <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                            <tr className="border-b border-body-color">
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Serial No
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Item
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Item Description
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Quantity
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Unit Price
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Discount
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Total
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white ">
                            {vendorDetails &&
                              vendorDetails?.map((vendor, index) => (
                                <tr
                                  key={index}
                                  className="hover:bg-grey cursor-pointer"
                                >
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.UTD}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.Item_Name}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.Item_Description}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.Quantity}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.Unit_Price}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.Discount}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.Total_Price}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Approver2;
