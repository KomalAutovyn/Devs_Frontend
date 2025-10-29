"use client";
import React, { useEffect, useMemo, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaClipboardCheck, FaUsers } from "react-icons/fa";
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
import FileViewer from "@/components/atoms/Fileviewer";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import MediumTitle from "@/components/atoms/MediumTitle";


const Approver2 = () => {
  const [filtereddata, setFiltereddata] = useState([]);
  const [remark, setRemark] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isClicked, setIsClicked] = useState(false)
  const user = useCurrentUser();
  const { toast } = useToast();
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
    { Header: "Sr No.", accessor: "tran_id" },
    {
      Header: "Request Date",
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
    { Header: "Branch", accessor: "Location" },
    { Header: "Customer Name", accessor: "Customer_Name" },
    { Header: "Variant Name", accessor: "Variant_Name" },
    { Header: "Color", accessor: "Color" },
    { Header: "Vehicle Price", accessor: "price", align: "right" },
    { Header: "Maximun Discount", accessor: "Max_discount", align: "right" },
    { Header: "Requested Discount", accessor: "Dise_Amt", align: "right" },
    { Header: "Approver 1 Name", accessor: "apr1_name" },
    { Header: "Approver 1 Remark", accessor: "Appr_1_Rem" },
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
    DATE_FROM: dateRange.from || currentDate,
    DATE_TO: dateRange.to || currentDate,
    branch: user?.branch,
    status: 2,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [Discount_Master, setDiscount_Master] = useState([]);
  const [popupdata, setPopupdata] = useState({
    Approved_Disc_Amt: "",
    tran_id: "",
    Dise_Amt: "",
    Status: "",
  });
  const [olddata, setOldData] = useState({
    Approved_Disc_Amt: "",
    tran_id: "",
    Dise_Amt: "",
    Status: "",
  });
  const [criteria, setCriteria] = useState([]);
  const [check, setCheck] = useState(true);

  const approver = async () => {
    if (!remark) {
      toast({
        title: `Please Enter Remark `,
        variant: "destructive",
      });
      return;
    }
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
          `${process.env.NEXT_PUBLIC_URL}/Dealsheet/approveby2DealSheet`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code, name: user?.name,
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

    if (!remark) {
      toast({
        title: `Please Enter Remark `,
        variant: "destructive",
      });
      return;
    }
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
          `${process.env.NEXT_PUBLIC_URL}/Dealsheet/rejectby2DealSheet`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code, name: user?.name,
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
    // if (name == "status") {
    //   setIsClicked(true)
    //   setFiltereddata([]);
    //   let newVlaue = value;
    //   if (value == 2) {
    //     newVlaue = null;
    //   }
    //   setFiltereddata(filterByStatus(tabledata, newVlaue));
    //   setIsClicked(false)
    // }
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleupdateChange = (name: any, value: any) => {
    setPopupdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row) => {
    console.log(row, "row")
    setPopupdata(row);
    setIsDialogOpen(true);
  };

  const handleModalOk = async () => {
    setIsClicked(true)


    // for update the amount
    if (popupdata.Approved_Disc_Amt <= popupdata.Dise_Amt) {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/updatediscountamountonlyDealSheet`,
        {
          tran_id: popupdata.tran_id,
          amt: popupdata.Approved_Disc_Amt ? popupdata.Approved_Disc_Amt : popupdata.Dise_Amt,
          Remark: remark || ''
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
            token: user?.email
          },
        }
      );

      setIsDialogOpen(false);
      await showdata();
    } else {

      toast({
        title: `Approved Amount Must Be Less Then Requested Amount`,
        variant: "destructive",
      });

      setIsModalVisible(false);
    }
    setIsClicked(false)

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
            compcode: user?.Comp_Code, name: user?.name,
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
    setFiltereddata([]);
    // setTabledata([]);
    setCriteria([]);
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
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Dealsheet/viewpaymentapproaldataDealSheet`,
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
              compcode: user?.Comp_Code, name: user?.name,
            },
          }
        );

        setCriteria(result.data.criteria);
        setTabledata(result.data.branch);
        setIsClicked(false)
      } catch (err) {
        console.log(err);
        setIsClicked(false)
      }
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };


  const maxDiscount = useMemo(() => {
    return Discount_Master.reduce((total, discountObj) => {
      console.log(discountObj, "discountObj", total, "total")
      const typeName = Object.keys(discountObj)[0];
      const percentage = discountObj[typeName];
      console.log(percentage, "percentage", typeName, "typeName")

    }, 0);
  }, [Discount_Master, popupdata]);



  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/PreData`,
        {
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("Fetched PreData:", response.data);
      setDiscount_Master(response.data.Discount_Master1);

    } catch (error) {
      // Handle the error here
      console.error("An error occurred while fetching data:", error);
      // Optionally, show an error message to the user
    }
  };



  const normalizedDiscounts = Discount_Master.map(obj => {
    const [label, percentage] = Object.entries(obj)[0];
    return { label, percentage };
  });

  const totalAvailableDiscount = useMemo(() => {
    if (!popupdata?.costDetails?.length) return 0;

    const detail = popupdata.costDetails[0];

    return normalizedDiscounts.reduce((total, { label, percentage }) => {
      let matchedPrice = null;

      for (let i = 1; i <= 15; i++) {
        if (detail[`Is_Add_On${i}_Label`]?.toUpperCase() === label.toUpperCase()) {
          matchedPrice = parseFloat(detail[`Price${i}`]) || 0;
          break;
        }
      }

      if (!matchedPrice) return total;

      return total + (matchedPrice * percentage) / 100;
    }, 0);
  }, [popupdata, normalizedDiscounts]);


  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-0.5 col-span-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex gap-x-2">
                <FaClipboardCheck size={30} className="mt-2" title="Presale" />
                <MediumTitle text="APPROVER GRID" />
              </div>
              <div className="flex justify-between gap-x-2">
                <Button
                  variant={"print"}
                  onClick={() => window.history.back()}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>

        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-3 flex gap-x-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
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
              selectValue="tran_id"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="300px"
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
            <DialogContent className="w-9/12  items-start h-[420px]  ">
              <DialogHeader>
                <DialogTitle>{popupdata.Customer_Name}' s Details

                </DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-12 h-full text-[12px] w-full   items-start gap-2">
                    {/* <div className="border p-1 col-span-12 lg:col-span-6 w-full">
                      <h1 className="text-lg  text-center mb-1 uppercase">Total Price</h1>
                      <table className="min-w-full bg-white border border-gray-300">
                        <tbody className='whitespace-nowrap text-ellipsis'>
                          <tr>
                            <td className="border px-1 ">Vehicle Sale Price                                                           </td>
                            <td className="border px-1 text-right">{popupdata.price}</td>
                          </tr>
                          {popupdata.RTO_Amount && (
                            <tr>
                              <td className="border px-1 ">RTO Amount</td>
                              <td className="border px-1 text-right">
                               
                                {popupdata.RTO_Amount}</td>
                            </tr>
                          )}
                          {popupdata.RTO_Fency_Number && (
                            <tr>
                              <td className="border px-1 ">RTO Fency Number Charge</td>
                              <td className="border px-1 text-right">
                               
                                {popupdata.RTO_Fency_Number}</td>
                            </tr>
                          )}
                          {popupdata.Municipal_Tax_Amount && (
                            <tr>
                              <td className="border px-1 ">Municipal Tax</td>
                              <td className="border px-1 text-right">
                               
                                {popupdata.Municipal_Tax_Amount}</td>
                            </tr>
                          )}
                          {popupdata.MGA_Amount && (
                            <tr>
                              <td className="border px-1 ">Accessories Amount (MRP)</td>
                              <td className="border px-1 text-right">
                               
                                {popupdata.MGA_Amount}</td>
                            </tr>
                          )}
                          {popupdata.EW_Amount && (
                            <tr>
                              <td className="border px-1 ">Extended Warranty Amount</td>
                              <td className="border px-1 text-right">
                               
                                {popupdata.EW_Amount}</td>
                            </tr>
                          )}
                          {popupdata.Ccp_Amount && (
                            <tr>
                              <td className="border px-1 ">CCP Amount</td>
                              <td className="border px-1  text-right">
                               
                                {popupdata.Ccp_Amount}</td>
                            </tr>
                          )}
                          {popupdata.MCP_Amount && (
                            <tr>
                              <td className="border px-1 ">MCP Amount</td>
                              <td className="border px-1 text-right">
                               
                                {popupdata.MCP_Amount}</td>
                            </tr>
                          )}
                          {popupdata.Loyalty_Amount && (
                            <tr>
                              <td className="border px-1 ">Loyalty Programme Amount</td>
                              <td className="border px-1 text-right">
                               
                                {popupdata.Loyalty_Amount}</td>
                            </tr>
                          )}
                          {popupdata.FASTAG_Amount && (
                            <tr>
                              <td className="border px-1 ">Fastag Amount</td>
                              <td className="border px-1 text-right">
                               
                                {popupdata.FASTAG_Amount}</td>
                            </tr>
                          )}
                          {popupdata.VAS_Amount && (
                            <tr>
                              <td className="border px-1 ">VAS Amount</td>
                              <td className="border px-1 text-right">
                               
                                {popupdata.VAS_Amount}
                              </td>
                            </tr>
                          )}

                          {(popupdata.Tcs !== undefined && popupdata.Tcs !== null && Number(popupdata.Tcs) !== 0) && (<tr>
                            <td className="border px-1 ">TCS</td>
                            <td className="border px-1 text-right">
                             
                              {popupdata.Tcs}
                            </td>
                          </tr>
                          )}
                          <tr>
                            <td className="border px-1 ">Vehicle On Road Price<span className='text-exit'>*</span></td>
                            <td className="border px-1 text-right font-bold">{popupdata.OnRoad_Price}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div> */}


                    <div className="border p-1 col-span-12 lg:col-span-6 w-full ">
                      <h1 className="text-lg text-center mb-1 uppercase">Total Price</h1>
                      <table className="min-w-full bg-white border border-gray-300">
                        <tbody className="whitespace-nowrap text-ellipsis">
                          <tr>
                            <td className="border px-1 py-2">Vehicle Sale Price</td>
                            <td className="border px-1 text-right py-2">{popupdata.price}</td>
                          </tr>

                          {/* 🔹 Loop through all 15 Add-On Labels & Prices */}
                          {Array.from({ length: 15 }, (_, i) => {
                            const labelKey = `Is_Add_On${i + 1}_Label`;
                            const priceKey = `Price${i + 1}`;
                            const subLabelKey = `Sub_Add_On${i + 1}_Label`;

                            // 🔹 Access inside costDetails[0]
                            const label = popupdata?.costDetails?.[0]?.[labelKey];
                            const price = popupdata?.costDetails?.[0]?.[priceKey];
                            const subLabel = popupdata?.costDetails?.[0]?.[subLabelKey];

                            return (
                              label &&
                              price && (
                                <tr key={i}>
                                  <td className="border px-1  py-2">
                                    {label} {subLabel ? `(${subLabel})` : ""}
                                  </td>
                                  <td className="border px-1  py-2 text-right">{price}</td>
                                </tr>
                              )
                            );
                          })}

                          <tr>
                            <td className="border px-1  py-2">
                              Vehicle On Road Price <span className="text-exit">*</span>
                            </td>
                            <td className="border px-1  py-2 text-right font-bold">
                              {popupdata.Total_Amt}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>


                    <div className="border p-1 col-span-12 lg:col-span-6 w-full">
                      <h1 className="text-lg  text-center mb-1 uppercase">Discounts</h1>
                      <table className="min-w-full bg-white border border-gray-300">
                        {/* <tbody className='whitespace-nowrap text-ellipsis'>
                          {popupdata.Consumer && (
                            <tr>
                              <td className="border px-1">Consumer Offer</td>
                              <td className="border px-1 text-right">{popupdata.Consumer}</td>
                            </tr>
                          )}
                          {popupdata.Corporate && (
                            <tr>
                              <td className="border px-1">Corporate Offer</td>
                              <td className="border px-1 text-right">{popupdata.Corporate}</td>
                            </tr>
                          )}
                          {(popupdata.Exchange && popupdata.Old_Vehicle == 'Yes') && (
                            <tr>
                              <td className="border px-1"> Exchange Offer</td>
                              <td className="border px-1 text-right">{popupdata.Exchange}</td>
                            </tr>
                          )}
                          {popupdata.MSSF_Amount && (
                            <tr>
                              <td className="border px-1">MSSF Offer</td>
                              <td className="border px-1 text-right">{popupdata.MSSF_Amount}</td>
                            </tr>
                          )}
                          {popupdata.Old_Vehicle_Amount && (
                            <tr>
                              <td className="border px-1">Old Car Discount</td>
                              <td className="border px-1 text-right">{popupdata.Old_Vehicle_Amount}</td>
                            </tr>
                          )}
                          {popupdata.Broker_Discount && (
                            <tr>
                              <td className="border px-1">IDC/Broker Discount</td>
                              <td className="border px-1 text-right">{popupdata.Broker_Discount}</td>
                            </tr>
                          )}
                          {popupdata.Insurance_Amount_Discount && (
                            <tr>
                              <td className="border px-1">Insurance Discount</td>
                              <td className="border px-1 text-right">{popupdata.Insurance_Amount_Discount}</td>
                            </tr>
                          )}
                          {popupdata.Loan_Amount_Discount && (
                            <tr>
                              <td className="border px-1">Finance Discount</td>
                              <td className="border px-1 text-right">{popupdata.Loan_Amount_Discount}</td>
                            </tr>
                          )}
                          {popupdata.MGA_Amount_Discount && (
                            <tr>
                              <td className="border px-1">Accessories Discount</td>
                              <td className="border px-1 text-right">{popupdata.MGA_Amount_Discount}</td>
                            </tr>
                          )}
                          {popupdata.RTO_Amount_Discount && (
                            <tr>
                              <td className="border px-1">RTO Discount</td>
                              <td className="border px-1 text-right">{popupdata.RTO_Amount_Discount}</td>
                            </tr>
                          )}
                          {popupdata.EW_Amount_Discount && (
                            <tr>
                              <td className="border px-1">EW Discount</td>
                              <td className="border px-1 text-right">{popupdata.EW_Amount_Discount}</td>
                            </tr>
                          )}
                          {popupdata.Ccp_Amount_Discount && (
                            <tr>
                              <td className="border px-1">CCP Discount</td>
                              <td className="border px-1 text-right">{popupdata.Ccp_Amount_Discount}</td>
                            </tr>
                          )}
                          {popupdata.MCP_Amount_Discount && (
                            <tr>
                              <td className="border px-1">MCP Discount</td>
                              <td className="border px-1 text-right">{popupdata.MCP_Amount_Discount}</td>
                            </tr>
                          )}
                          {popupdata.VAS_Amount_Discount && (
                            <tr>
                              <td className="border px-1">VAS Discount</td>
                              <td className="border px-1 text-right">{popupdata.VAS_Amount_Discount}</td>
                            </tr>
                          )}
                          <tr>
                            <td className="border px-1 font-semibold">Total Available discount
                              <span className='text-exit'>*</span>
                            </td>
                            <td className="border px-1 font-semibold text-right">{maxDiscount?.toFixed(2)}</td>
                          </tr>
                          <tr>
                            <td className="border px-1 font-semibold">Requested discount
                              <span className='text-exit'>*</span>
                            </td>
                            <td className="border px-1 font-semibold text-right">{popupdata.Dise_Amt}</td>
                          </tr>
                          <tr>
                            <td className="border px-1 font-semibold">Approve discount
                              <span className='text-exit'>*</span>
                            </td>
                            <td className="border px-1 font-semibold text-right gap-x-4 grid grid-cols-2">
                              <div className="col-span-2 lg:col-span-1">
                                <Ainput
                                  handleInputChange={handleupdateChange}
                                  name="Approved_amt"
                                  value={popupdata.Approved_amt ? popupdata.Approved_amt : popupdata.Dise_Amt}
                                  className="bg-off"
                                />
                              </div>
                              <div className="col-span-2 lg:col-span-1">
                                <Button variant={"update"} onClick={handleModalOk} className="mt-2 uppercase mb-2 w-full">
                                  update
                                </Button>
                              </div>

                            </td>
                          </tr>
                        </tbody> */}


                        <tbody>
                          {popupdata?.costDetails?.length > 0 &&
                            normalizedDiscounts.map(({ label, percentage }) => {
                              const detail = popupdata.costDetails[0];

                              // 🔹 Find matching add-on by label
                              let matchedPrice = null;
                              for (let i = 1; i <= 15; i++) {
                                if (detail[`Is_Add_On${i}_Label`]?.toUpperCase() === label.toUpperCase()) {
                                  matchedPrice = parseFloat(detail[`Price${i}`]) || 0;
                                  break;
                                }
                              }

                              if (!matchedPrice) return null; // no match, skip

                              // 🔹 Calculate discount
                              const discountValue = ((matchedPrice * percentage) / 100).toFixed(2);

                              return (
                                <tr key={label}>
                                  <td className="border px-1  py-2">
                                    {label.charAt(0).toUpperCase() + label.slice(1).toLowerCase()} Offer
                                  </td>
                                  <td className="border px-1 text-right  py-2">
                                    {discountValue} ({percentage}%)
                                  </td>
                                </tr>
                              );
                            })}

                          <tr>
                            <td className="border px-1 font-semibold  py-2">Total Available discount
                              <span className='text-exit'>*</span>
                            </td>
                            <td className="border px-1 font-semibold text-right  py-2">{totalAvailableDiscount?.toFixed(2)}</td>
                          </tr>
                          <tr>
                            <td className="border px-1 font-semibold  py-2">Requested discount
                              <span className='text-exit'>*</span>
                            </td>
                            <td className="border px-1 font-semibold text-right  py-2">{popupdata.Dise_Amt}</td>
                          </tr>
                          <tr>
                            <td className="border px-1 font-semibold  py-2">Approve discount
                              <span className='text-exit'>*</span>
                            </td>
                            <td className="border px-1 font-semibold text-right gap-x-4 grid grid-cols-2  py-2">
                              <div className="col-span-2 lg:col-span-1">
                              <Ainput
                                  handleInputChange={handleupdateChange}
                                  name="Approved_Disc_Amt"
                                  value={popupdata.Approved_Disc_Amt }
                                  className="bg-off"
                                />
                              </div>
                              <div className="col-span-2 lg:col-span-1">
                                <Button variant={"update"} onClick={handleModalOk} className="mt-2 mb-2 w-full">
                                  Update
                                </Button>
                              </div>

                            </td>
                          </tr>
                        </tbody>




                      </table>
                    </div>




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
