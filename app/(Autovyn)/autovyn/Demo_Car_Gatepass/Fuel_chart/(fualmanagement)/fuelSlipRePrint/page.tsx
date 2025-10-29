"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import ImageA from "@/components/atoms/Image";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useState, useRef, useEffect } from "react";
import { useReactToPrint } from "react-to-print";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import OtpInput from "@/components/atoms/otpInput";
import Swal from "sweetalert2";
import { MdAccountCircle } from "react-icons/md";
import { Car } from "lucide-react";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 5000,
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
const columns = [
  { Header: "Un. ID", accessor: "UTD" },
  { Header: "fuel slip No.", accessor: "TRAN_ID" },
  { Header: "Customer Name", accessor: "CUSTOMER_NAME" },
  { Header: "Model Name", accessor: "ModelName" },
  {
    Header: "creation date",
    accessor: "CreatedAt",
  },
  { Header: "Fuel Type", accessor: "TYPE_OF_FUEL" },
  { Header: "Req. quantity", accessor: "QUANTITY" },
  {
    Header: "Print Count",
    accessor: "FUEL_SLIP_FLAG",
    Cell: ({ value }) => (value === null ? 1 : value),
  },
];

const options = [
  {
    value: "1",
    label: "New Car",
  },
  {
    value: "2",
    label: "Demo Car",
  },
  {
    value: "3",
    label: "Inter Branch",
  },
];

const Interbranchfuelslipprint = () => {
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
  const [currentTime, setCurrentTime] = useState();

  const [tabledata, setTabledata] = useState([]);
  const [company, setCompany] = useState({});
  const [democarfatch, setDemocarfatch] = useState({});
  const [RowData, setRowData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [OtpReciever, setOtpReciever] = useState({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState(null);
  const [fromData, setFromData] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    TRAN_TYPE: "1",
    otp: "",
  });
  const [image, setImage] = useState();
  const user = useCurrentUser();
  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleOtp = (newValue) => {
    setFromData((prevData) => ({
      ...prevData,
      otp: newValue,
    }));
  };
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentTime(new Date());
  //   }, 1000);

  //   return () => clearInterval(interval);
  // }, []);

  useEffect(() => {
    tabledataapi();
  }, []);

  const tabledataapi = async () => {
    try {
      setIsLoading(true)
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/NewCarRePrintView`,
        {
          multi_loc: user?.branch,
          DATE_FROM: fromData?.DATE_FROM,
          DATE_TO: fromData?.DATE_TO,
          TRAN_TYPE: fromData?.TRAN_TYPE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsLoading(false)
      setTabledata(result.data.DemoCarFetch);
    } catch (error) {
      setIsLoading(false)
      console.error("Error fetching data:", error);
    }finally{
      setIsLoading(false)
    }
  };

  // const ondoubleclicked = (row) => {
  //   printapi(row);
  //   setCurrentTime(new Date().toLocaleTimeString());
  //   tabledataapi();
  // };
  const ondoubleclicked = (row) => {
    model();
    setRowData(row);
  };

  const printapi = async (row) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/RePrintNewCar`,
        {
          UTD: row.UTD,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setCompany(result.data.company[0]);
      setDemocarfatch(result.data.DemoCarFetch[0]);
      tabledataapi();
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const RePrintMaster = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/RePrintMaster`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data.UserDetails[0], "result.data.UserDetails[0]");
      setOtpReciever(result.data.UserDetails[0]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    RePrintMaster();
  }, []);
  useEffect(() => {
    if (
      democarfatch &&
      Object.keys(democarfatch).length > 0 &&
      company &&
      Object.keys(company).length > 0
    ) {
      handlePrint();
    }
  }, [democarfatch, company]);

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const handleBack = () => {
    history.back();
  };
  const model = () => {
    setIsDialogOpen(true);
  };
  const GenerateOtp = async () => {
    const otp = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOtp(otp);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/SendOtp`,
        {
          Sender: user?.name,
          SenderID: user?.id,
          multi_loc: user?.branch,
          otp: otp,
          RowData: RowData,
          User_Name: OtpReciever?.User_Name,
          User_Mob: OtpReciever?.User_Mob,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      showSideAlert(
        `Otp Sent to Mr./Mrs./Miss. ${OtpReciever?.User_Name} (Contact - ${OtpReciever?.User_Mob})`,
        "success"
      );
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const SubmitOtp = () => {
    if (fromData.otp == generatedOtp) {
      setIsDialogOpen(false);
      showSideAlert("OTP Verified Successfully", "success");
      printapi(RowData);
      setCurrentTime(new Date().toLocaleTimeString());
      tabledataapi();
    } else {
      showSideAlert("Incorrect OTP! Please try again.", "warning");
    }
  };
  useEffect(() => {
    if(!isDialogOpen){
      setGeneratedOtp(null)
      setRowData({});
      setFromData((prevData) => ({
        ...prevData,
        otp: '',
      }));
    }
  }, [isDialogOpen]);
  return (
    <div className="dark:bg-primary dark:bg-opacity-10">
     <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
    <div className="flex items-center gap-2 px-1 font-semibold text-xs lg:text-xl text-pretty uppercase">
      <Car size={28} /> 
      Fuel Slip Re-Print
    </div>
    <div className="flex">
      <Button className="ml-1" variant="print" onClick={handleBack}>
        Back
      </Button>
    </div>
  </div>
</div>

      <div
        className="grid grid-cols-1 md:grid-cols-12 gap-1  dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
        id="pdfContent"
      >
        <div className="md:col-span-3">
          <Ainput
            title="DATE FROM"
            type="date"
            name="DATE_FROM"
            value={fromData.DATE_FROM}
            handleInputChange={handleDateChange}
          />
        </div>
        <div className="md:col-span-3">
          <Ainput
            title="DATE TO"
            type="date"
            name="DATE_TO"
            value={fromData.DATE_TO}
            handleInputChange={handleDateChange}
          />
        </div>
        <div className="md:col-span-3">
          <SelectSearch
            title="Fuel Slip Type"
            options={options}
            name="TRAN_TYPE"
            selectedValue={fromData.TRAN_TYPE}
            handleInputChange={handleDateChange}
          />
        </div>

        <div className="md:col-span-2 mt-6">
          <Button variant={"save"} onClick={tabledataapi}>
            show
          </Button>
        </div>
        <div className="md:col-span-3"></div>
      </div>
      <div className="grid grid-cols-12 gap-2   shadow-signUp mt-3 dark:bg-primary dark:bg-opacity-10">
        <div className="col-span-12  pb-4 mb-4">
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={ondoubleclicked}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center min-h-screen p-4 hidden print:block">
        <div ref={componentRef}>
          <div className="grid grid-cols-1 sm:grid-cols-2 p-1 gap-3 mt-1">
            {[1, 2].map((value, index) => (
              <div key={index} className="relative w-full h-full border">
                <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                  <p className="text-[30px] font-bold text-gray-500 ml-6">
                    {company.Comp_Name}
                  </p>
                </div>
                <div className="uppercase flex justify-between p-1 text-[12px]">
                  {/* <p className="underline">satija's</p> */}
                  <p className="underline">{company?.Comp_Name}</p>
                  <p className="underline">
                    Credit memo{" "}
                    {value === 1 ? "Vendor's copy" : "Dealer's copy"}
                  </p>
                </div>
                {/* <div className="uppercase flex justify-center p-1 text-[12px] mt-1">
                  <h1 className="font-bold mt-3">{democarfatch?.FuelVendor}</h1>
                </div> */}
                <hr className="w-full" />
                <div className="justify-center mt-1 text-center">
                  <p>{company?.Godw_Add1}</p>
                  <p className="text-7xl underline font-serif">
                    {democarfatch.Tag}
                  </p>
                  {/* <p>{company?.Godw_Add2}</p> */}
                  {/* <p>{company?.Godw_Add3}</p> */}
                </div>
                <div className="flex justify-between pl-1 text-[12px] ">
                  <p>
                    {democarfatch.TRAN_TYPE == 1
                      ? "New Car Fuel Slip (Re-Print)"
                      : democarfatch.TRAN_TYPE == 2
                      ? "Demo Car Fuel Slip (Re-Print)"
                      : "Inter Branch Fuel Slip (Re-Print)"}
                  </p>
                </div>
                <div className="mt-0 flex justify-between p-1 text-[12px]">
                  <p>Fuel Slip Seq - {democarfatch.TRAN_ID}</p>
                  <p>Date: {democarfatch?.CreatedAt}</p>
                </div>
                <hr className="w-full" />
                <div className="mt-1 flex justify-center text-center p-1">
                  <p>Please issue following Product & Charge in our account</p>
                </div>
                <div className="mt-1 flex justify-center text-center">
                  <p>{company?.Godw_Name}</p>
                </div>
                <hr className="w-full" />
                <div className="mt-2 p-1 text-[12px]">
                  {democarfatch.TRAN_TYPE == 2 && (
                    <>
                      <p className="w-64">
                        Vehicle No: {democarfatch?.VEH_REGNO} /{" "}
                        {democarfatch?.ModelName}
                      </p>
                      <p>Vehicle Reading: {democarfatch?.KM_DRIVEN}</p>
                    </>
                  )}
                  {democarfatch.TRAN_TYPE == 1 && (
                    <>
                      <p>Customer Name: {democarfatch?.CUSTOMER_NAME}</p>
                      <p>Vehicle: {democarfatch?.ModelName}</p>
                    </>
                  )}
                  {democarfatch.TRAN_TYPE == 3 && (
                    <>
                      <p>Vehicle: {democarfatch?.ModelName}</p>
                    </>
                  )}
                  <p>Vendor: {democarfatch?.FuelVendor}</p>
                  <p>
                    {democarfatch?.TYPE_OF_FUEL} :{" "}
                    {democarfatch?.QUANTITY != "999"
                      ? democarfatch?.QUANTITY
                      : ""}
                    L
                  </p>
                  {democarfatch.TRAN_TYPE == 2 && (
                    <>
                      <div className="flex justify-end -mt-20">
                        <img
                          src={democarfatch.ImageLink}
                          alt={`Image ${index}`}
                          className="h-32 w-32 rounded-lg shadow-sm border-grey object-contain"
                        />
                      </div>
                    </>
                  )}
                  {democarfatch.TRAN_TYPE == 3 && (
                    <>
                      <div className="flex justify-end -mt-20">
                        <img
                          src={democarfatch.ImageLink}
                          alt={`Image ${index}`}
                          className="h-32 w-32 rounded-lg shadow-sm border-grey object-contain"
                        />
                      </div>
                    </>
                  )}
                </div>
                <div className="mt-1 flex justify-start text-center p-1">
                  <p>Remark: {democarfatch?.REMARK}</p>
                </div>
                <hr className="w-full" />
                <div className="flex justify-between mt-3 p-1 text-[12px] py-3">
                  <div>
                    <p>QCM Signature</p>
                  </div>
                  <div>
                    <p>SM/GM Signature</p>
                  </div>
                  <div>
                    <p>BM Signature</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent
          className="lg:w-[650px] lg:h-[300px] md:w-[1300px] md:h-[650px] w-[350px] h-[450px] dark:bg-primaryop bg-off"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle className="mb-2 mt-1">
              OTP Verification for Slip No - {RowData.UTD}
            </DialogTitle>
            <hr className="mb-2 mt-1 bg-body-color" />
            <DialogDescription>
              <div className="mt-10 p-2">
                <div className="p-2 dark:bg-primary dark:bg-opacity-10 bg-opacity-10">
                  <OtpInput
                    autoFocus={true}
                    handleInputChange={handleOtp}
                    value={fromData.otp}
                  />
                </div>

                <div
                  className="flex justify-center gap-1   pb-4 rounded-lg p-2"
                  id="pdfContent"
                >
                  <div className="md:col-span-2 mt-5">
                    <Button variant={"save"} onClick={GenerateOtp}>
                      Generate OTP
                    </Button>
                  </div>
                  <div className="md:col-span-2 mt-5">
                    <Button variant={"save"} onClick={SubmitOtp}>
                      Submit OTP
                    </Button>
                  </div>
                </div>
                <h6 className="text-exit text-xl flex justify-center">
                  OTP will be sent to Mr./Mrs./Miss. {OtpReciever?.User_Name}{" "}
                  (Contact No. - {OtpReciever?.User_Mob})
                </h6>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Interbranchfuelslipprint;
