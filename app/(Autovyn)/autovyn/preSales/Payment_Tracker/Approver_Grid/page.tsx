"use client";
import React, { useEffect, useState } from "react";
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
    {
      Header: "Sr",
      accessor: "tran_id", // Key for the data
    },
    {
      Header: "Model Variant Name",
      accessor: "Model_Variant_Name", // Key for the data
    },
    {
      Header: "Payment Mode",
      accessor: "Mode_OF_Payement", // Key for the data
    },
    {
      Header: "Request Date",
      accessor: "Request", // Key for the data

    },
    {
      Header: "Customer Name",
      accessor: "Customer_Name", // Key for the data
    },
    {
      Header: "Mobile No",
      accessor: "Mobile_No", // Key for the data
    },
    {
      Header: "Bill No",
      accessor: "Bill_No", // Key for the data
    },
    {
      Header: "Amount",
      accessor: "Dise_Amt", // Key for the data
      Cell: ({ value }) => `${parseFloat(value).toFixed(2)}`, // Format as currency
    },
    {
      Header: "Request By",
      accessor: "srmname", // Key for the data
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
  const [popupdata, setPopupdata] = useState({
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
      title: `${selectedrowdata.length} `,
      text: `Entries Are Selected To Approve`,
      confirmButtonText: 'OK',
      cancelButtonText: 'Cancel',
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      //approve button
      const tran_id = selectedrowdata;
      setIsClicked(true)
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Payment_Tracker/approveby2`,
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
      title: `${selectedrowdata.length} `,
      text: `Entries Are Selected To Reject`,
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
          `${process.env.NEXT_PUBLIC_URL}/Payment_Tracker/rejectby2`,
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
  const doubleclicked = (row) => {
    setPopupdata(row);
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
          `${process.env.NEXT_PUBLIC_URL}/Payment_Tracker/viewpaymentapproaldata`,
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
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between  gap-4">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                <FaClipboardCheck size={30} className="" title="Presale" />
                <div>APPROVER GRID</div>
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
          <div className="md:col-span-3 flex gap-x-1">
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
              selectValue="tran_id"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="250px"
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
            <DialogContent className="w-6/12  items-start ">
              <DialogHeader>
                <DialogTitle>{popupdata.Customer_Name}' s Details
                </DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="p-6  rounded-lg shadow-md">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-sm lg:text-base">
                      {/* Request Date */}
                      <div className="flex">
                        <span className="font-semibold">Date:</span>
                        <span className="ml-2">{popupdata.Request}</span>
                      </div>
                      <div className="flex">
                        <span className="font-semibold">Bill No:</span>
                        <span className="ml-2">{popupdata.Bill_No}</span>
                      </div>
                      {/* Customer Name */}
                      <div className="flex">
                        <span className="font-semibold">Customer Name:</span>
                        <span className="ml-2">{popupdata.Customer_Name}</span>
                      </div>
                      <div className="flex">
                        <span className="font-semibold">Payment Mode:</span>
                        <span className="ml-2">{popupdata.Mode_OF_Payement}</span>
                      </div>
                      {/* Mobile No */}
                      <div className="flex">
                        <span className="font-semibold">Mobile No:</span>
                        <span className="ml-2">{popupdata.Mobile_No}</span>
                      </div>
                      <div className="flex">
                        <span className="font-semibold"> Amount:</span>
                        <span className="ml-2">{popupdata.Dise_Amt}</span>
                      </div>
                      <div className="flex">
                        <span className="font-semibold whitespace-nowrap text-ellipsis">Model Variant:</span>
                        <span className="ml-2 whitespace-nowrap text-ellipsis">{popupdata.Model_Variant_Name}</span>
                      </div>
                      <div className="flex">
                        &nbsp;
                      </div>

                      {/* Bill No */}


                      {/* Request By */}
                      <div className="flex">
                        <span className="font-semibold">Request By:</span>
                        <span className="ml-2">{popupdata.srmname}</span>
                      </div>
                      {popupdata?.Document && (
                        <div className="flex">
                          <span className="font-semibold">Document:</span>
                          <div className="lg:col-span-3 md:col-span-6 col-span-12">
                            <FileViewer
                              fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${popupdata?.Document}`}
                            />
                          </div>
                        </div>
                      )}

                      {/* Requested Amount */}


                      {/* Approved Amount */}
                      {/* <div className="flex">
                        <span className="font-semibold">Approved Amount:</span>
                        <span className="ml-2">{popupdata.Approved_amt}</span>
                      </div> */}

                      {/* Conditional Update Amount */}
                      {/* {dates.status === 2 && (
                        <div className="flex flex-col">
                          <span className="font-semibold mb-1">Update Amount:</span>
                          <div className="flex gap-2">
                            <Ainput
                              handleInputChange={handleupdateChange}
                              name="Approved_amt"
                              value={popupdata.Approved_amt}
                            />
                            <Button
                              variant="update"
                              onClick={handleModalOk}
                              className="uppercase mt-2"
                            >
                              Update
                            </Button>
                          </div>
                        </div>
                      )} */}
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
