"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Swal from "sweetalert2";
import ImageA from "@/components/atoms/Image";
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import DataTable from "../vendortable";



const Status = [
  {
    value: 0,
    label: "Pending",
  },
  {
    value: 1,
    label: "Failed Cases",
  },
  {
    value: 2,
    label: "Payment Done",
  },
  {
    value: 3,
    label: "Rejected",
  },
];


const pymtdone = [
  {
    value: 0,
    label: "No",
  },
  {
    value: 1,
    label: "Yes",
  }

];


function Accounts() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const columns = [
    { Header: "Bil no.", accessor: "bill_no" },
    { Header: "bill date", accessor: "Bill_Date" },
    { Header: "Ledger Name", accessor: "Ledger_Name" },
    { Header: "GST no.", accessor: "GST" },
    {
      Header: "Amount",
      accessor: "Inv_amt",
      align: "right",
      Cell: ({ value }) => parseFloat(value).toFixed(2) // Format the value to fixed two decimal places
    },
    { Header: "branch", accessor: "branch" },
    { Header: "create by", accessor: "user_name" },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
      Cell: ({ row }) => (
        <div className={` border-4 p-1 border ${row.original.Appr_1_Stat == 1 ? 'border-save' : row.original.Appr_1_Stat == 0 ? 'border-exit' : 'border-yellow'}`}>{row.original.apr1_name}</div>
      )
    },
    {
      Header: "Approver 2",
      accessor: "apr2_name",
      Cell: ({ row }) => (
        <div className={` border-4 p-1 border ${row.original.Appr_2_Stat == 1 ? 'border-save' : row.original.Appr_2_Stat == 0 ? 'border-exit' : 'border-yellow'}`}>{row.original.apr2_name}</div>
      )
    },
    {
      Header: "Approver 3",
      accessor: "apr3_name",
      Cell: ({ row }) => (
        <div className={` border-4 p-1 border ${row.original.Appr_3_Stat == 1 ? 'border-save' : row.original.Appr_3_Stat == 0 ? 'border-exit' : 'border-yellow'}`}>{row.original.apr3_name}</div>
      )
    },
    {
      Header: "Approve",
      id: "actions",
      Cell: ({ row }) => (
        <div>
          <Button className="ml-2 border h-6 bg-save" disabled={row.original.status_appr != null ? true : false} variant="approve" onClick={() => handleApprove(row.original, row.index)}>
            {row.original.Fin_Appr == '1' ? "Approved" : "Approve"}
          </Button>
        </div>
      ),
    },
    {
      Header: "Reject",
      id: "action",
      Cell: ({ row }) => (
        <div>
          <Button className="ml-2 border h-6 bg-exit" disabled={row.original.status_reject != null ? true : false} variant="reject" onClick={() => handleReject(row.original, row.index)}>
            {row.original.Fin_Appr == '0' ? "Rejected" : "Reject"}

          </Button>
        </div>
      ),
    },
  ];

  const user = useCurrentUser();
  function getCurrentDate(monthsBack = 0, daysBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    today.setDate(today.getDate() - daysBack);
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
  const OneDayBackDate = getCurrentDate(0, 1);


  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
      showConfirmButton: false,
      timer: 1000,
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
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: OneDayBackDate,
    DATE_TO: currentDate,
    Status: "",
    branch: "",
    Image: ""
  });
  const [tabledata, setTabledata] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [rowData, setRowData] = useState({});
  const [branch, setBranch] = useState([]);
  const [showdata, setShowdata] = useState(true)
  const [showimage, setShowimage] = useState(false)
  const [rejectremark, setRejectremark] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null);
  const [chequeimage, setChequeimage] = useState()

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleChange = (name, value) => {
    setRowData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };


  const handleRowDoubleClick = (row, index) => {
    setRowData({ ...row, index });
    setShowdata(true)
    setShowimage(false)
    setIsDialogOpen(true);
  };


  const rejectremarkcencel = () => {
    setRejectremark(false)
  }


  useEffect(() => {
    branchapi()
    tabledataapi()
  }, [])


  const branchapi = async () => {
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/users/BranchApi`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data.branch)
      setBranch(result.data.branch)
    }
    catch (error) {
      console.error("Error fetching data:", error);
    }
  }


  const tabledataapi = async () => {
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/expense`,
        {
          loc_code: dates.branch,
          user_code: user?.id,
          dateFrom: dates.DATE_FROM,
          dateTo: dates.DATE_TO
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data.data)
      setTabledata(result.data.data)
      setChequeimage(null)
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }


  const handleApprove = async (rowData, index) => {
    console.log(index, "in")
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/ApproveExpense`,
        {
          ...rowData,
          user_code: user?.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      const updatedTableData = [...tabledata];
      updatedTableData[index] = result.data.data[0];
      setTabledata(updatedTableData);
      showSideAlert(`${result.data.Message}`, "success")
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };


  const handleReject = (rowData, index) => {
    setRejectremark(true)
    setRowData({ ...rowData, index })
  }


  const handleReject1 = async () => {
    if (rowData?.remark) {
      try {
        const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/RejectExpense`,
          {
            ...rowData,
            user_code: user?.id,
            Remark: rowData?.remark
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setRejectremark(false)
        const updatedTableData = [...tabledata];
        updatedTableData[rowData.index] = result.data.data[0];
        setTabledata(updatedTableData);
        showSideAlert(`${result.data.Message}`, "success")
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    } else {
      console.log("else")
    }
  }


  const updatedata = async () => {
    try {
      const formdata1 = new FormData()
      formdata1.append("rowData", JSON.stringify({ ...rowData, user_code: user?.id }));
      formdata1.append("Image", dates.Image);
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/UpdateExpenseDetails`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result)
      setRowData(result.data.data[0])
      const updatedTableData = [...tabledata];
      updatedTableData[rowData?.index] = result.data.data[0];
      setTabledata(updatedTableData);
      showSideAlert(`${result.data.Message}`, "success")
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }


  const imagecheck = () => {
    setShowdata(false)
    setShowimage(true)
  }

  const backtodetails = () => {
    setShowdata(true)
    setShowimage(false)
  }

  const openImageModal = () => {
    setSelectedImage();
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };



  const onrowclicked = (row) => {
    setChequeimage(row.chqImage)
    console.log(row)
  }


  return (
    <div className="relative">
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaUsers size={34} className="" title="Payroll" />
                <div className="ml-4">vendor payment process</div>
              </div>
              <div className="flex">
                <Button variant={"print"}   >
                  back
                </Button>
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
          <div className="md:col-span-2">
            <SelectSearch
              title="branch"
              options={branch}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch}
              name={"branch"}
            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title="Status"
              options={Status}
              handleInputChange={handleDateChange}
              selectedValue={dates.Status}
              name={"Status"}
            />
          </div>
          <div className="md:col-span-2 mt-5">
            <Button variant={"save"} onClick={tabledataapi} >
              show
            </Button>
          </div>
          <div className="md:col-span-3"></div>
          <div className="md:col-span-12 ">
            <div className="col-span-12">
              <DataTable
                columns={columns}
                data={tabledata}
                height="350px"
                onRowDoubleClick={handleRowDoubleClick}
                handlecheque={openImageModal}
                onRowClick={onrowclicked}
              />
            </div>
          </div>
        </div>
        <div className="col-span-12">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[500px]" style={{ overflow: 'hidden' }}>
              <DialogHeader>
                <DialogTitle>Details</DialogTitle>
                <hr className="ml-2 bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-12 text-lg gap-4 h-full p-4">
                    {showdata && <>
                      <div className="col-span-12 md:col-span-6  xl:col-span-6 -mt-4">
                        <div className="flex"><span className="text-lg font-semibold">UTD</span>: {rowData?.UTD} </div>
                        <div className="flex"><span className="text-lg font-semibold">Bill No.</span>: {rowData?.bill_no}  </div>
                        <div className="flex"><span className="text-lg font-semibold">Bill Date</span>: {rowData?.Bill_Date} </div>
                        <div className="flex"><span className="text-lg font-semibold">Branch</span>:{rowData?.branch} </div>
                        <div className="flex"><span className="text-lg font-semibold">Create By</span>:{rowData?.user_name} </div>
                      </div>
                      <div className="col-span-12 md:col-span-6 xl:col-span-6 -mt-4">
                        <div className="flex"><span className="text-lg font-semibold">Gst No.</span>:{rowData?.GST} </div>
                        <div className="flex"><span className="text-lg font-semibold">Amount</span>:{rowData?.Inv_amt} </div>
                        <div className="flex"><span className="text-lg font-semibold">Approver 1</span>:{rowData?.apr1_name} </div>
                        <div className="flex"><span className="text-lg font-semibold">Approver 2</span>:{rowData?.apr2_name} </div>
                        <div className="flex"><span className="text-lg font-semibold">Approver 3</span>:{rowData?.apr3_name} </div>
                      </div>
                      <div className="col-span-12 -mt-4">
                        <div className="flex"><span className="text-lg font-semibold">Ledger Name</span>: {rowData?.Ledger_Name} </div>
                      </div>
                      <div className="col-span-12 md:col-span-6 xl:col-span-6 ">
                        <Ainput title="autovyn pymt. vch. No."
                          type="text"
                          name="Autovyn_Pymt_Vch"
                          value={rowData?.Autovyn_Pymt_Vch}
                          handleInputChange={handleChange} />
                      </div>

                      <div className="col-span-12 md:col-span-6 xl:col-span-6">
                        <Ainput title="utr no."
                          type="text"
                          name="Utr_no"
                          value={rowData?.Utr_no}
                          handleInputChange={handleChange} />
                      </div>
                      <div className="col-span-12 md:col-span-6 xl:col-span-6">
                        <Ainput title="utr date"
                          type="date"
                          name="Utr_Date"
                          value={rowData?.Utr_Date}
                          handleInputChange={handleChange} />
                      </div>
                      <div className="col-span-12 md:col-span-6 xl:col-span-6">
                        <SelectSearch title="Payment done"
                          name="Pymt_Done"
                          options={pymtdone}
                          selectedValue={rowData?.Pymt_Done?.toString()}
                          handleInputChange={handleChange} />
                      </div>

                      <div className="col-span-12 md:col-span-6 xl:col-span-6">
                        <Ainput title="amount"
                          name="Amount"
                          value={rowData?.Amount}
                          handleInputChange={handleChange} />
                      </div>

                      <div className="col-span-12 mt-5 md:col-span-6 xl:col-span-6">
                        <input type="file"
                          title="upload image"
                          name="uploadDoc"
                          onChange={(event) => handleFileChange(event)}
                          className="border" />
                      </div>
                      <div className=" col-span-12 md:col-span-6 xl:col-span-6">
                        <Button variant={"update"} disabled={rowData?.Fin_Appr == 1 ? false : true} onClick={updatedata} >
                          Update
                        </Button>
                      </div>
                      <div className=" col-span-12 md:col-span-6 xl:col-span-6">
                        <Button variant={"save"} onClick={imagecheck} >
                          view Doc.
                        </Button>
                      </div>
                    </>}

                    {showimage && (
                      <>
                        <div className="-mt-4  col-span-12 h-[350px] w-full">
                          <Slider {...settings} style={{ WebkitOverflowScrolling: 'touch', scrollbarWidth: 'thin', scrollbarColor: '#888 #f1f1f1' }}>
                            {rowData?.ImagePaths?.split("|")?.map((item, index) => (
                              <div key={index} className="h-[400px] w-full "  >
                                <img alt="image" src={`http://cloud.autovyn.com:3000/fetch?filePath=${item}`} className="object-contain h-full w-full" />
                              </div>
                            ))}
                          </Slider>
                        </div>
                        <div className="col-span-12">
                          <Button className="ml-1" variant={"print"} onClick={backtodetails} >
                            back
                          </Button>
                        </div>
                      </>
                    )}

                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>


        </div>
      </div>
      {selectedImage !== null && (
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center bg-black bg-opacity-75 z-50">
          <img alt="full-image" src={`http://cloud.autovyn.com:3000/fetch?filePath=${chequeimage}`} className="max-w-[1000px] max-h-[500px]" />
          <Button className="absolute top-36 right-40" variant={"print"} onClick={closeImageModal} >
            Close
          </Button>
        </div>
      )}

      {rejectremark && <div className="grid grid-cols-12 p-2 bg-off border rounded shadow-trans h-28 w-[408px] absolute lg:top-14 lg:right-[15px] top-[350px] right-2">
        <div className="col-span-12">
          <Ainput title="remark" name="remark" value={rowData?.remark} handleInputChange={handleChange} />
        </div>
        <div className="col-span-6 mt-2">
          <Button variant={"print"} onClick={handleReject1}>
            Reject
          </Button>
        </div>
        <div className="col-span-6 mt-2">
          <Button variant={"print"} onClick={rejectremarkcencel} >
            Cencel
          </Button>
        </div>
      </div>

      }


    </div>



  );
}

export default Accounts;
