"use client";
import React, { useEffect, useState } from "react";
import { useFormData1 } from "./Context/FormDataContext";
import DataTable1 from "./OfferTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";

import DataTable from "./Table";
import { Button } from "@/components/ui/button";
import ATextArea from "@/components/atoms/textArea";
import Swal from "sweetalert2";

// import DataTable from "@/components/Templates/reactTable";
const Bookingdetails = ({ varientValue, setAlotReferese, refresh }) => {
  const { toast } = useToast();
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);

  const { formData1, setFormData1 } = useFormData1();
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

  const columns1 = [
    { Header: "Model Variant", accessor: "model_name" },
    { Header: "Model Color", accessor: "color" },
    { Header: "Branch", accessor: "Branch" },
    { Header: "Available Chassis", accessor: "chassisCount" },
  ];

  const columns2 = [
    { Header: "SRNO", accessor: "UTD", headerAlign: "center", align: "center" },
    {
      Header: "Chassis No",
      accessor: "chassis_no",
      headerAlign: "center",
      align: "center",
    },
    {
      Header: "Engine No",
      accessor: "eng_no",
      headerAlign: "center",
      align: "center",
    },

    {
      Header: "Purchase Date",
      accessor: "PInv_Date",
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
      headerAlign: "center",
      align: "center",
    },
    ,
    {
      Header: "Model Variant",
      accessor: "model_name",
      headerAlign: "center",
      align: "center",
    },
    {
      Header: "Ageing",
      accessor: "AgeingInDays",
      headerAlign: "center",
      align: "center",
    },
    {
      Header: "Model Color",
      accessor: "color",
      headerAlign: "center",
      align: "center",
    },
    {
      Header: "Branch Name",
      accessor: "Branch",
      headerAlign: "center",
      align: "center",
    },
  ];

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    branch: "",
  });
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
  const [check, setCheck] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [showtable, setShowtable] = useState(true);
  const [AllotedFlag, setAllotedFlag] = useState(null);

  const [allotRemark, setAllotRemark] = useState({
    allotRemark: "",
  });

  useEffect(() => {
    const effectiveVariant = varientValue || formData1?.Modl_Var;
    if (effectiveVariant && user) {
      data1(effectiveVariant);
    }
  }, [varientValue, formData1?.Modl_Var, user]);

  const transformData = (data) => {
    const groupedData = {};

    data.forEach((item) => {
      const key = `${item.model_name}-${item.color}-${item.Branch}`;
      if (!groupedData[key]) {
        groupedData[key] = {
          model_name: item.model_name,
          color: item.color,
          Branch: item.Branch,
          BranchCode: item.BranchCode,
          chassisCount: 0,
          chassisDetails: [],
        };
      }
      groupedData[key].chassisCount += 1;
      groupedData[key].chassisDetails.push({
        chassis_no: item.chassis_no,
        chassis_id: item.chassis_id,
        eng_no: item.Eng_No,
        model_name: item.model_name,
        color: item.color,
        AgeingInDays: item.AgeingInDays,
        PInv_Date: item.PInv_Date,
        UTD: item.UTD,
        Branch: item.Branch,
        BranchCode: item.BranchCode,
      });
    });

    return Object.values(groupedData);
  };

  const handleDataChange = (name: any, value: any) => {
    setAllotRemark((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const [isClickedSumbit, setIsClickedSumbit] = useState(false);
  const handleSubmit = async () => {
    if (!allotRemark?.allotRemark) {
      toast({
        title: "Enter De-Allotment Remark",
        variant: "destructive",
      });
      return;
    }
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/dealotchasno`,
        {
          LOC_CODE: user?.branch,
          reason: allotRemark?.allotRemark,
          tran_id: formData1?.Enq_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (result.data?.Status === true) {
        toast({
          title: "De-Allot Data Fetch Successful",
          variant: "default",
        });
        setAllotRemark({
          allotRemark: "",
        });
        setIsClickedSumbit(true);
        setIsDialogOpen2(false);
        setAlotReferese(true);
        setIsClicked(false);
      } else {
        toast({
          title: result.data?.Message || "De-Allot Failed",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("De-allotment error:", error);
      toast({
        title: "An error occurred during de-allotment",
        variant: "destructive",
      });
    }
  };

  const [Message, setMessage] = useState("")
  const data1 = async (effectiveVariant) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/DeAllotedChassisView`,
        {
          LOC_CODE: user?.branch,
          varientValue: effectiveVariant,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result, "DeAllotedChassisView")
      if (result?.data?.length == 0) {
        toast({
          title: "No Data Found",
          variant: "destructive",
        });
        setTabledata([]);
      } else {
        toast({
          title: "Fetch Successfull",
          variant: "default",
        });

        const transformedData = transformData(result.data.ChassisData);
        setTabledata(transformedData);
        setMessage(result.data?.Message);
      }
    } catch (err) {
      console.log(err);
    }
  };

  console.log(Message)

  const Assigner = async () => {
    if (!selectedrowdata[0]) {
      toast({
        title: "No Chassis Selected",
        variant: "destructive",
      });
      return;
    }
    console.log(formData1, 'komalnuwalllll')

    if (formData1?.Mob_Ver === '0' || !formData1.Mob_Ver) {
      toast({
        title: "Please Verify Mobile Number First",
        variant: "destructive",
      });
      return
    }

    if (formData1?.Enq_Stat !== '6') {
      toast({
        title: "Booking Required",
        description: "Complete the booking before allotment.",
        variant: "destructive",
      });
      return;
    }
    setIsClicked(true);

    const rowData = selectedrowdata[0].rowData;

    console.log(rowData,'rowData')
    const payload = {
      UTD: rowData.UTD,
      chassis_no: rowData.chassis_no,
      eng_no: rowData.eng_no,
      chassis_id: rowData.chassis_id,
      AgeingInDays: rowData.AgeingInDays,
      Branch: rowData.Branch,
      chassis_Branch: rowData.BranchCode,
      PInv_Date: rowData.PInv_Date,
      color: rowData.color,
      tran_id: formData1.Enq_id,
      Created_by: user?.name,
      Id: user?.id,
      LOC_CODE: user?.branch,
      EMP_CODE: user?.EMPCODE,
      customer_name: formData1?.Ledg_Name,
      Allot_Modl_Code: rowData?.model_name,
      DSE_CODE: formData1?.DSE_Gen,
    };
    console.log(rowData, "selectedrowdata");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/alotchasno`,
        { formData: payload },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response.data.Status, "alotchasno");
      if (response.data.Status == false) {
        toast({
          title: response?.data?.Message,
          variant: "destructive",
        });
      } else if (response.data.Status == true) {
        toast({
          // title: "Allotment request get successfully and pending for Approval",
          title: response?.data?.Message,
          variant: "default",
        });
      }
      setIsClickedSumbit(false);
      setIsDialogOpen1(false);
      setAlotReferese(true);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);
      toast({
        title: err?.response?.data?.Message || "Allotment Failed",
        description: err?.response?.data?.error || "Please try again later.",
        variant: "destructive",
      });
    }
  };

  const [selectedChassisDetails, setSelectedChassisDetails] = useState({
    model_name: "",
    color: "",
    Branch: "",
    chassisDetails: [],
  });

  const onRowDoubleClick = (row) => {
    if (formData1.Enq_Stat == "2" || formData1.Enq_Stat == "5") {
      return;
    }
    console.log(row,'rowrowrowrowrowrow')
    const { model_name, color, Branch, chassisDetails } = row;
    setSelectedChassisDetails({ model_name, color, Branch, chassisDetails });
    setIsDialogOpen1(true);
  };

  const handleOnClick = async (row) => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "Do you really want to proceed with de-allotment?",
      confirmButtonText: "Yes",
      cancelButtonText: "No",
      showCancelButton: true,
      allowOutsideClick: false,
      allowEscapeKey: true,
      backdrop: true,
    });

    if (!confirmed.isConfirmed) {
      return; // Exit if user clicks "No"
    }

    setIsDialogOpen2(true);
    setAllotRemark({
      allotRemark: "",
    });
  };

  const formatDate = (dateString: any) => {
    if (!dateString) return "";
    const parts = dateString.split("T")[0].split("-");
    // parts = [yyyy, MM, dd]
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  };

  return (
    <div>
      {formData1?.Enq_id && (
        <div>
          {formData1?.chas_no &&
            formData1?.Approval_Status !== "De-Alloted" && (
              <div className="relative border border-dark dark:border-white rounded mt- bg-white mt-4 dark:bg-primary/10">
                <div className="absolute -mt-3 left-4 bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Vehicle Details
                </div>

                <div className="grid grid-cols-12 mt-3  ">
                  <div className="col-span-12  mb-1 px-4  w-full   dark:bg-opacity-10 rounded shadow-sm">
                    <div className="grid grid-cols-12 gap-y-2 gap-x-4 text-sm md:text-base">
                      <div className="col-span-12 xl:col-span-3 md:col-span-3 flex">
                        <span className="w-1/3 text-left">Model</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className="w-2/3 text-left">
                          {formData1?.modl_lable}
                        </span>
                      </div>

                      <div className="col-span-12 xl:col-span-5 md:col-span-5 flex">
                        <span className="w-1/3 text-left">Model Variant</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className="w-2/3 text-left">
                          {formData1?.Allot_Modl_Code}
                        </span>
                      </div>

                      <div className="col-span-12 xl:col-span-4 md:col-span-4 flex">
                        <span className="w-1/3 text-left">Color</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className="w-2/3 text-left">
                          {formData1?.color_label}
                        </span>
                      </div>

                      <div className="col-span-12 xl:col-span-3 md:col-span-3 flex">
                        <span className="w-1/3 text-left">Chassis No</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className="w-2/3 text-left">
                          {formData1?.chas_no}
                        </span>
                      </div>

                      <div className="col-span-12 xl:col-span-5 md:col-span-5 flex">
                        <span className="w-1/3 text-left">Engine No</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className="w-2/3 text-left">
                          {formData1?.Eng_No}
                        </span>
                      </div>

                      <div className="col-span-12 xl:col-span-4 md:col-span-4 flex">
                        <span className="w-1/3 text-left">Allotment Date</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className="w-2/3 text-left uppercase">{formatDate(formData1?.Booking_Date)}</span>
                      </div>

                      <div className="col-span-12 xl:col-span-3 md:col-span-3 flex">
                        <span className="w-1/3 text-left">Alloted by</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className="w-2/3 text-left uppercase ">
                          {formData1?.create_by}
                        </span>
                      </div>

                      <div className="col-span-12 xl:col-span-5 md:col-span-5 flex">
                        <span className="w-1/3 text-left">Purchase Date</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className="w-2/3 text-left">{formatDate(formData1?.PInv_Date?.split("T")[0])}</span>
                      </div>

                      <div className="col-span-12 xl:col-span-4 md:col-span-4 flex">
                        <span className="w-1/3 text-left">Allotment Status</span>
                        <span className="w-1/12 text-center">:</span>
                        <span
                          className={`w-2/3 text-left font-semibold ${formData1?.Approval_Status === "Approved"
                            ? "text-green text-[17px]"
                            : formData1?.Approval_Status === "Pending"
                              ? "text-yellow text-[17px]"
                              : formData1?.Approval_Status === "Rejected"
                                ? "text-exit text-[17px]"
                                : formData1?.Approval_Status === "De-Alloted"
                                  ? "text-exit text-[17px]"
                                  : "text-gray-600"
                            }`}
                        >
                          {" "}
                          {formData1?.Approval_Status}
                        </span>
                      </div>

                      <div className="col-span-12 xl:col-span-12 md:col-span-12  flex  justify-center">
                        <span className="">
                          {formData1?.Approval_Status === "Approved" && (
                            <div className=" font-medium">
                              <Button
                                variant={"print"}
                                onClick={handleOnClick}
                                className="mr-3  w-full "
                                disabled={
                                  isClickedSumbit ||
                                  formData1.Enq_Stat == "2" ||
                                  formData1.Enq_Stat == "5" || formData1.Enq_Stat == "1" || formData1.Enq_Stat == "7" 
                                }
                              >
                                De-allot
                              </Button>
                            </div>
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          {formData1?.Approval_Status !== "Approved" &&
            formData1?.Approval_Status !== "Pending" && (
              <div className="md:col-span-12 -mt-11">
                <DataTable
                  columns={columns1}
                  data={tabledata}
                  onRowDoubleClick={onRowDoubleClick}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                />
              </div>
            )}
        </div>
      )}

      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
        {/* <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}> */}
        <DialogContent className="w-10/12 items-start mt-10 grid gri-">
          <DialogHeader>
            <DialogTitle className="capitalize">Select Chassis  </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>

              <div className="text-[13px] ">
                {Message}
              </div>
              <DataTable1
                status={1}
                columns={columns2}
                data={selectedChassisDetails?.chassisDetails || []}
                selectValue="chassis_no"
                onRowDoubleClick={() => {
                  console.log("okk");
                }}
                check={check}
                texta="Allot Chassis"
                handleapprove={Assigner}
                setsellectedrowdata={setsellectedrowdata}
                height="380px"
                showRejectButton={AllotedFlag ? true : false}
              />
              <HashloaderComponent isLoading={isClicked} />
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen2} onOpenChange={setIsDialogOpen2}>
        <DialogContent className="w-[1000px] items-start mt-10 p-8">
          <DialogHeader>
            <DialogTitle className="capitalize">
              Enter De-Allotment Remark
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription className="px-2">
              <ATextArea
                title={"Remark for De-Allotment"}
                name="allotRemark"
                value={allotRemark?.allotRemark}
                rows={"4"}
                handleInputChange={handleDataChange}
              />
              <Button variant={"save"} onClick={handleSubmit} className=" py-2">
                SUBMIT
              </Button>
              <HashloaderComponent isLoading={isClicked} />
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
