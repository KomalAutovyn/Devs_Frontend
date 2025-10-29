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
    { Header: "PO Number", accessor: "SRNo" },
    { Header: "Order Date", accessor: "Policy_No" },
    { Header: "Total Amount", accessor: "Customer_Name" },
    { Header: "Asset Category", accessor: "Web_Policy" },
    { Header: "Number of Items", accessor: "CRE_NAME" },
    { Header: "Expected Delivery Date", accessor: "Chassis_No" },
    { Header: "Requested By", accessor: "Engine_No" },
    { Header: "Approval Status", accessor: "Registration_No" },
  ];
  function MgaCellRenderer({ value }) {
    const color = getColorForMga(value);
    return (
      <div style={{ border: `2px solid ${color}`, padding: "3px" }}>
        ₹{value ? value : ''}
      </div>
    );
  }
  function getColorForMga(value) {
    let color;
    criteria?.forEach((item) => {
      if (parseInt(value) <= parseInt(item?.Range_1)) color = "red";
      else if (
        parseInt(value) < parseInt(item.Range_2) &&
        parseInt(value) > parseInt(item.Range_1)
      )
        color = "yellow";
      else if (parseInt(value) >= parseInt(item.Range_2)) color = "green";
    });
    return color;
  }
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
  const [dates, setDates] = useState({
    DATE_FROM: "2024-04-01",
    DATE_TO: currentDate,
    branch: user?.branch,
    status: 2,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [popupdata, setPopupdata] = useState({
    Approved_amt: "",
    tran_id: "",
    Dise_Amt: "",
    Status: "",
  });
  const [olddata, setOldData] = useState({
    Approved_amt: "",
    tran_id: "",
    Dise_Amt: "",
    Status: "",
  });
  const [criteria, setCriteria] = useState([]);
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
          `${process.env.NEXT_PUBLIC_URL}/discount/approveby2`,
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
  const handleReapproval = (row) => {
    setIsClicked(true)
    Router.push(`/autovyn/account/discount/reapproval?JKNJKBBJHHVHVHGVVGHVGHVHVGHVGHVGGHGGVVVVGGVHVHJVJVHGVGCFGCFGJHBHJBJHYTFTFGCCHGVHGVHGVGHVHGCCTFTYFTYUUGYGYGYUYUGYUVVVVVYHGVHVYHGVYVYHVYHVGHVHVGHHVGHVGTCGHCTGCTGCTGTGVYHHGVUHYJGYHJVTGFTYFYTFYYFYFYFFVFTFFYYGYGYUHGVYGVHYGVYYUFTYFTYFFTYTYFFTYFFTYGVGHGHCCTGCTGTFTYTGFTFTYFYGHTGCDRFRDDTFTTFTTRDTRDRTDTDRTDRTDRTDDRDRTRDTRRRRDTRRGRRDDRRDRDDRYYDYT=${row.cells[17].value}`)
    setIsClicked(false)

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
          `${process.env.NEXT_PUBLIC_URL}/discount/rejectby2`,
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
    setPopupdata(row);
    setIsDialogOpen(true);
  };

  const handleModalOk = async () => {
    setIsClicked(true)
    // for update the amount
    if (popupdata.Approved_amt <= popupdata.Dise_Amt) {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/updatediscountamountonly`,
        {
          tran_id: popupdata.tran_id,
          amt: popupdata.Approved_amt,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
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

  function filterByStatus(data, status) {
    return data.filter((item) => item.status_khud_ka == status);
  }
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
          `${process.env.NEXT_PUBLIC_URL}/discount/viewdiscountapproaldata`,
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

        setCriteria(result.data.criteria);
        setTabledata(result.data.branch);
        // let status;
        // if (dates.status == 2) {
        //   status = null;
        // } else {
        //   status = dates.status;
        // }
        // setFiltereddata(filterByStatus(result.data.branch, status))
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
  const findold = async (UTD) => {
    setIsClicked(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/viewold`,
        {
          UTD: UTD
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setIsDialogOpen1(true);
      setOldData(result.data)

    } catch (err) {
      console.log(err);
    }
    setIsClicked(false)

  }


  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                <FaUsers size={34} className="" title="Payroll" />
                <div>PURCHASE APPROVER GRID</div>

              </div>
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
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-11/12 items-start ">
              <DialogHeader>
                <DialogTitle>{popupdata.Cust_Name} ' s Details

                </DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-12 h-fit text-xs lg:text-sm  items-start">
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      {popupdata.reapp_emp && popupdata.reapp_remark && (
                        <button
                          className="capitalize text-xs bg-exit py-1 px-1 rounded   font-bold text-white shadow hover:bg-slate-900/90 transition-transform transform hover:-rotate-1 hover:scale-105 dark:bg-slate-50 dark:bg-primary dark:hover:bg-slate-50/90"
                          onClick={() => findold(popupdata.UTD)} style={{ marginLeft: '10px' }}>
                          View Old entry
                        </button>)}
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        date: <span className="capitalize font-bold">{popupdata.Curr_Date?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        branch: <span className="capitalize font-bold">{popupdata.godw_name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        rto : <span className="capitalize font-bold">{popupdata.RTO_Chrg == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        RM Name: <span className="capitalize font-bold">{popupdata.RM_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        SRM Name: <span className="capitalize font-bold">{popupdata.SRM_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        customer name:<span className="capitalize font-bold"> {popupdata.Cust_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        ew: <span className="capitalize font-bold">{popupdata.EW == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        pan number:<span className="capitalize font-bold"> {popupdata.Pan_No?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        ccp:  <span className="capitalize font-bold">{popupdata.CCP == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        mobile number: <span className="capitalize font-bold">  {popupdata.Mob?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Loyalty: <span className="capitalize font-bold">{popupdata.Loyalty_Card == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>

                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        fast tag: <span className="capitalize font-bold">{popupdata.FastTeg == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        car model: <span className="capitalize font-bold">{popupdata.Modl_Group_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        old car exchange:
                        <span className="capitalize font-bold"> {popupdata.Car_Exch == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6 ">
                        model Variant: <span className="capitalize font-bold">{popupdata.modl_name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        consumer offer: <span className="capitalize font-bold">{popupdata.Consumer}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Color: <span className="capitalize font-bold">{popupdata.Veh_Clr_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Corporate Offer: <span className="capitalize font-bold">{popupdata.Corporate}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Expected Del. Date: <span className="capitalize font-bold">{popupdata.Delv_Date?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Exchange Offer: <span className="capitalize font-bold">{popupdata.Exch}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Loan Type: <span className="capitalize font-bold">{popupdata.Loan_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Dse Remark: <span className="capitalize font-bold">{popupdata.remark_dse?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Mga Amount: <span className="capitalize font-bold">{popupdata.MGA_Amt}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Requested Amount: <span className="capitalize font-bold">{popupdata.Dise_Amt}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Approved Amount: <span className="capitalize font-bold">{popupdata.Approved_amt}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6">
                        Insurance:<span className="capitalize font-bold"> {popupdata.Insurance == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    {dates.status == 2 && (
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                        <div className="font-semibold  capitalize ml-6 flex">
                          Update  Amount:
                          <Ainput
                            handleInputChange={handleupdateChange}
                            name="Approved_amt"
                            value={popupdata.Approved_amt}

                          />
                        </div>

                        <Button variant={"update"} onClick={handleModalOk}>
                          update
                        </Button>

                      </div>
                    )}
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2"></div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
            <DialogContent className="w-10/12 items-start mt-10">
              <DialogHeader>
                <DialogTitle className="capitalize text-exit">
                  old Entry OF  {olddata.Cust_Name}
                </DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-12 h-fit text-xs lg:text-sm  items-start">
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                        <div className="font-semibold  capitalize ml-6">
                          branch:<span className="capitalize font-bold">  {olddata.godw_name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="font-semibold  capitalize ml-6 text-exit">
                        date: <span className="capitalize font-bold">{olddata.Curr_Date}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  capitalize ml-6 text-exit">
                        rto : <span className="capitalize font-bold">{olddata.RTO_Chrg == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        RM Name: <span className="capitalize font-bold">{olddata.RM_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        SRM Name: <span className="capitalize font-bold">{olddata.SRM_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        customer name: <span className="capitalize font-bold">{olddata.Cust_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        ew: <span className="capitalize font-bold">{olddata.EW == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        pan number:<span className="capitalize font-bold"> {olddata.Pan_No}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        ccp: <span className="capitalize font-bold">{olddata.CCP == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        mobile number: <span className="capitalize font-bold">{olddata.Mob}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Loyalty: <span className="capitalize font-bold">{olddata.Loyalty_Card == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>

                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        fast tag:<span className="capitalize font-bold"> {olddata.FastTeg == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        car model:<span className="capitalize font-bold"> {olddata.Modl_Group_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        old car exchange:
                        <span className="capitalize font-bold">{olddata.Car_Exch == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6 ">
                        model Variant: <span className="capitalize font-bold">{olddata.modl_name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        consumer offer: <span className="capitalize font-bold">{olddata.Consumer}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Color: <span className="capitalize font-bold">{olddata.Veh_Clr_Name}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Corporate Offer: <span className="capitalize font-bold">{olddata.Corporate}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Expected Del. Date: <span className="capitalize font-bold">{olddata.Delv_Date}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Exchange Offer: <span className="capitalize font-bold">{olddata.Exch}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Loan Type: <span className="capitalize font-bold">{olddata.Loan_Name?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Dse Remark:<span className="capitalize font-bold">  {olddata.remark_dse?.toLowerCase()}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Mga Amount: <span className="capitalize font-bold"> {olddata.MGA_Amt}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Requested Amount:<span className="capitalize font-bold"> {olddata.Dise_Amt}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Approved Amount:<span className="capitalize font-bold"> {olddata.Approved_amt}</span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  capitalize ml-6">
                        Insurance: <span className="capitalize font-bold"> {olddata.Insurance == 1 ? "yes" : "no"}</span>
                      </div>
                    </div>

                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2"></div>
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
