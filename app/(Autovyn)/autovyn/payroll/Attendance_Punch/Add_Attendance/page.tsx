"use client";
import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import AButton from "@/components/atoms/Buttton";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import DataTable from "@/components/Templates/reactTable";
import { FaImage, FaUsers } from "react-icons/fa";
import { GoX } from "react-icons/go";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { MdFlipCameraIos } from "react-icons/md";
import FileViewer from "@/components/atoms/Fileviewer";
import Ainput from "@/components/atoms/Input";
import AinputDate from "@/components/atoms/dateInput";

export default function Addattendance() {
  function showSideAlert(message: any, type: any) {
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

  const getDotColor = (index, stat, isLastDotRed) => {
    if (stat == 4) {
      return isLastDotRed == "Y" ? "bg-exit" : "bg-green"; // Last dot logic
    }
    if (index < stat - 1) {
      return "bg-green";
    }
    return "bg-yellow";
  };
  const columns = [
    {
      Header: "Status",
      accessor: "stat",
      Cell: ({ row }) => (
        <div className="flex space-x-2">
          {[1, 2, 3].map((dot, index) => (
            <span
              key={index}
              className={`w-4 h-4 rounded-full ${getDotColor(
                index,
                row.original.stat,
                row.original.Man_Rej
              )}`}
            />
          ))}
        </div>
      ),
      width: 10,
    },
    { Header: "EMP. CODE", accessor: "EmpCode" },
    { Header: "EMP. NAME", accessor: "EmpName" },
    { Header: "DESIGNATION", accessor: "EmployeeDesignation" },
    { Header: "in time", accessor: "In1" },
    { Header: "out time", accessor: "Out1" },
    { Header: "Date", accessor: "Date" },
    { Header: "reason", accessor: "Mipunch_Reason" },
    { Header: "remark", accessor: "MI_Remark" },
    { Header: "head name", accessor: "head_remark_by" },
    { Header: "head remark", accessor: "head_remark" },
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const options = { weekday: "long" };
      const day = new Intl.DateTimeFormat("en-US", options).format(now);
      const formattedDate = now.toISOString().split("T")[0];

      setDateTime({
        date: formattedDate,
        time: now.toLocaleTimeString(),
        day: day,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const user = useCurrentUser();
  const [dateTime, setDateTime] = useState({
    date: "",
    time: "",
    day: "",
  });
  const [flag, setFlag] = useState(0);
  const [punchData, setPunchData] = useState({
    In_Add: "",
    Out_Add: "",
  });

  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [videoStream, setVideoStream] = useState<MediaStream | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showCaptureButton, setShowCaptureButton] = useState(false);
  const [GoXButton, setGoX] = useState(false);
  const [isOpenCameraDisabledIN, setIsOpenCameraDisabledIN] = useState(false);
  const [isOpenCameraDisabledOUT, setIsOpenCameraDisabledOUT] = useState(false);
  const [ShowSave, setShowSave] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [model, setModel] = useState({});
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [useFrontCamera, setUseFrontCamera] = useState(true);

  useEffect(() => {
    fetchPunchData();
  }, []);

  const fetchPunchData = async () => {
    setIsLoading(true);
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getPunchingInfo`,
        {
          params: {
            EMPCODE: user?.EMPCODE,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "getPunchingInfo");

      const punchData = result?.data?.Result?.[0];
      if (punchData) {
        setPunchData(punchData);
        setIsOpenCameraDisabledIN(
          punchData.In_Add !== undefined && punchData.In_Add !== null
        );
        setIsOpenCameraDisabledOUT(
          punchData.Out_Add !== undefined && punchData.Out_Add !== null
        );
      } else {
        console.warn("Punch data is empty or not available");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAddress = async (latitude: any, longitude: any) => {
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse`,
        {
          params: {
            lat: latitude,
            lon: longitude,
            format: "json",
          },
        }
      );
      console.log(response, "reverse");
      return response.data.display_name;
    } catch (error) {
      console.error("Error fetching address:", error);
      return null;
    }
  };

  useEffect(() => {
    showdata();
  }, []);

  const showdata = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getPendingAppList`,
        {
          params: {
            Comp_Code: user?.Comp_Code,
            name: user?.name,
            EMPCODE: user?.EMPCODE,
            StartDate: dateTime.date,
            EndDate: dateTime.date,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "getPendingAppList");
      setTabledata(response.data.Result);
      setFilteredData(response.data.Result);
    } catch (error) {
      console.error("Error fetching travel expenses:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const AddpunchIn = () => {
    setFlag(1);
    openCamera();
  };
  const AddpunchOut = () => {
    setFlag(2);
    openCamera();
  };

  const openCamera = async () => {
    try {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            const address = await fetchAddress(latitude, longitude);
            setLocation(address || `Lat: ${latitude}, Lon: ${longitude}`);
            const response = await axios.get(
              `${process.env.NEXT_PUBLIC_URL}/mobile/checkLocationInOut`,
              {
                params: {
                  Latitude: latitude,
                  Longitude: longitude,
                  EMPCODE: user?.EMPCODE,
                },
                headers: {
                  compcode: user?.Comp_Code,
                  name: user?.name,
                },
              }
            );

            console.log(response, "checkLocationInOut");
            if (response.data.Result[0]?.Result == 1) {
              const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                  facingMode: useFrontCamera
                    ? "user"
                    : { exact: "environment" },
                },
              });
              setVideoStream(stream);
              if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.play();
                setShowCaptureButton(true);
              }
            } else if (response.data.Result[0]?.Result == "0") {
              Swal.fire({
                icon: "error",
                title: "Error!",
                text: `You are outside the Area,please try from geo location`,
              });
            } else if (response.data.Result[0]?.Result) {
              Swal.fire({
                icon: "error",
                title: "Error!",
                text: `${response.data.Result[0]?.Result}`,
              });
            }
          },
          (error) => {
            if (error.code === error.PERMISSION_DENIED) {
              showSideAlert("Please enable GPS & camera permissions.", "error");
            } else if (error.code === error.POSITION_UNAVAILABLE) {
              showSideAlert(
                "GPS is unavailable. Please check your settings.",
                "error"
              );
            } else {
              showSideAlert(
                "An unknown error occurred while accessing GPS.",
                "error"
              );
            }
            setLocation(null);
          }
        );
      }
    } catch (error) {
      console.error("Error accessing camera or checking location:", error);
    }
  };

  const AddpunchInOut = async () => {
    if (imageSrc == null) {
      showSideAlert("Please Upload Correctly Image...", "warning");
      return;
    }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            console.log(dateTime);
            const updatePunchInResponse = await axios.get(
              `${process.env.NEXT_PUBLIC_URL}/mobile/${
                flag == 1 ? "AddPunchIN" : flag == 2 ? "AddPunchOUT" : ""
              }`,
              {
                params: {
                  empCode: user?.EMPCODE,
                  date: dateTime.date,
                  time: dateTime.time,
                  latitude: latitude,
                  longitude: longitude,
                  in_address: location,
                  out_address: location,
                },
                headers: {
                  compcode: user?.Comp_Code,
                  name: user?.name,
                },
              }
            );
            console.log(updatePunchInResponse, "AddpunchInOut Save");
            Swal.fire({
              icon: `${
                updatePunchInResponse.data.Status === true ? "success" : "info"
              }`,
              title: `${
                updatePunchInResponse.data.Status === true ? "Success!" : "Info"
              }`,
              text: updatePunchInResponse.data.Message,
            });
            setIsOpenCameraDisabledIN(true);
            fetchPunchData();
            await uploadAttendance();
            showdata();
            setImageSrc(null);
            setGoX(false);
          } catch (error) {
            console.error("Error during Punch In:", error);
          }
        },
        (error) => {
          if (error.code === error.PERMISSION_DENIED) {
            showSideAlert("Please enable GPS to submit attendance.", "error");
          } else if (error.code === error.POSITION_UNAVAILABLE) {
            showSideAlert(
              "GPS is unavailable. Please check your settings.",
              "error"
            );
          } else {
            showSideAlert(
              "An unknown error occurred while accessing GPS.",
              "error"
            );
          }
        }
      );
    }
  };

  const captureImage = async () => {
    try {
      if (videoRef.current && canvasRef.current) {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        if (context) {
          canvas.width = videoRef.current.videoWidth;
          canvas.height = videoRef.current.videoHeight;
          context.drawImage(
            videoRef.current,
            0,
            0,
            canvas.width,
            canvas.height
          );

          if (location) {
            context.font = "25px Arial";
            context.fillStyle = "red";
            context.textBaseline = "bottom";

            const maxWidth = canvas.width - 20;
            const lineHeight = 30;
            const y = 10;
            const x = canvas.height - 10;
            console.log("Address being displayed:", location);
            wrapText(context, location, x, y, maxWidth, lineHeight);
          }
          const dataUrl = canvas.toDataURL("image/png");
          setImageSrc(dataUrl);
          videoStream?.getTracks().forEach((track) => track.stop());
          setVideoStream(null);
          setShowCaptureButton(false);
          setShowSave(false);
          setGoX(true);
        }
      }
    } catch (error) {
      console.error("Error capturing image:", error);
    }
  };

  const toggleCamera = () => {
    setUseFrontCamera((prevState) => !prevState);
    openCamera();
  };

  const wrapText = (
    context: any,
    text: any,
    x: any,
    y: any,
    maxWidth: any,
    lineHeight: any
  ) => {
    const words = text.split(" ");
    let line = "";
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";
      const metrics = context.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        context.fillText(line, y, x);
        line = words[n] + " ";
        x -= lineHeight;
      } else {
        line = testLine;
      }
    }
    context.fillText(line, y, x);
  };

  const uploadAttendance = async () => {
    try {
      const formData = new FormData();
      formData.append("empCode", user?.EMPCODE || "");
      if (flag == 1 && imageSrc) {
        const blob = await fetch(imageSrc).then((res) => res.blob());
        formData.append("punchIn", blob, "attendance.png");
      } else if (flag == 2 && imageSrc) {
        const blob = await fetch(imageSrc).then((res) => res.blob());
        formData.append("punchOut", blob, "attendance.png");
      }
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/mobile/uploadAttendance`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "uploadAttendance");
    } catch (error) {
      console.log(error);
    }
  };

  const getStatusColorClass = (status: string) => {
    const trimmedStatus = status.trim().charAt(0);
    if (trimmedStatus === "P") {
      return "w-2/3 text-left";
    } else if (trimmedStatus === "A") {
      return "w-2/3 text-left";
    } else {
      return "";
    }
  };

  const cancealImage = () => {
    setImageSrc(null);
    setGoX(false);
    setShowCaptureButton(false);
  };

  const onRowDoubleClick = (rowData: any) => {
    console.log(rowData);
    setModel(rowData);
    setIsModalVisible(true);
  };
  const handleModalOk = () => {
    setIsModalVisible(false);
  };

  function formatTimeToHHMM(time: string): string {
    const [hours, minutes] = time.split(":").map(Number);

    let period = "AM";
    let formattedHours = hours;

    if (hours === 0) {
      formattedHours = 12;
    } else if (hours >= 12) {
      period = "PM";
      if (hours > 12) {
        formattedHours = hours - 12;
      }
    }

    const formattedMinutes = minutes.toString().padStart(2, "0");
    return `${formattedHours}:${formattedMinutes} ${period}`;
  }

  function formatDateTime(dateTime: string): string {
    if (dateTime === "1970-01-01 00:00:00.000") return "N/A";
    const datePart = dateTime.split(" ")[0];
    const timePart = dateTime.split(" ")[1];

    const [year, month, day] = datePart.split("-");
    const formattedDate = `${day}-${month}-${year}`;

    const formattedTime = formatTimeToHHMM(timePart);

    return `${formattedDate} ${formattedTime}`;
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
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    head_remark: "",
  });
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const [filteredData, setFilteredData] = useState(tabledata);
  const handleFilter = () => {
    setIsLoading(true);
    const from = new Date(dates.DATE_FROM).getTime();
    const to = new Date(dates.DATE_TO).getTime();

    if (from && to) {
      const result = tabledata.filter((item) => {
        const itemDate = new Date(item.Date).getTime();
        return itemDate >= from && itemDate <= to;
      });
      setFilteredData(result);
    }
    setIsLoading(false);
  };

  function formatDateToDDMMYYYY(date: Date): string {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  }
  const today = new Date();
  const formattedDate = formatDateToDDMMYYYY(today);

  return (
    <div>
      <div className="grid grid-cols-12 p-3 gap-2">
        <div className="col-span-12 md:col-span-12 lg:col-span-5 shadow-signUp rounded-2xl bg-gray-100 dark:bg-dark">
          <div className="p-4">
            <div className="col-span-12 flex flex-col sm:flex-row items-center justify-between py-1 bg-white dark:bg-dark px-4 rounded-lg mb-2">
              <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl flex gap-x-2 ">
                {" "}
                <FaUsers size={34} title="Payroll" /> Add Attendance
              </h1>

              <div className="flex  flex-wrap gap-x-2">
                <Button
                  variant={"save"}
                  disabled={ShowSave}
                  onClick={AddpunchInOut}
                >
                  save
                </Button>
                <Button variant="print" onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-12 md:col-span-12 justify-center text-center  uppercase font-bold">
                Date: - {formattedDate} {dateTime.time} {dateTime.day}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-6 mt-4">
              <div className="col-span-6 ">
                <div className="grid grid-cols-12">
                  <div className="col-span-12 flex justify-center">
                    <Button
                      disabled={isOpenCameraDisabledIN}
                      type="button"
                      variant={"save"}
                      onClick={AddpunchIn}
                    >
                      {" "}
                      Punch In{" "}
                    </Button>
                  </div>
                  <div className="col-span-12 mt-2">
                    <p className="text-[13px]">
                      Punch In: -{" "}
                      {punchData?.App_In1?.date
                        ? formatDateTime(punchData.App_In1.date)
                        : "N/A"}
                    </p>
                    <p className="text-[13px]">
                      Address: - {punchData?.In_Add || "N/A"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-span-6 ">
                <div className="grid grid-cols-12">
                  <div className="col-span-12 flex justify-center">
                    <Button
                      disabled={isOpenCameraDisabledOUT}
                      type="button"
                      variant={"print"}
                      onClick={AddpunchOut}
                    >
                      {" "}
                      Punch Out{" "}
                    </Button>
                  </div>
                  <div className="col-span-12 mt-2">
                    <p className="text-[13px]">
                      Punch Out: -{" "}
                      {punchData?.App_Out1?.date
                        ? formatDateTime(punchData?.App_Out1?.date)
                        : "N/A"}
                    </p>
                    <p className="text-[13px]">
                      Address: - {punchData?.Out_Add || "N/A"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-12 md:col-span-12 flex justify-center">
                <label className="bg-gray-50 dark:bg-gray-700 h-[200px] w-[400px] flex items-center shadow-darkshadow justify-center  border-gray-300 border-dashed rounded-lg ">
                  {!imageSrc ? (
                    <video
                      ref={videoRef}
                      className="h-full w-full rounded-lg object-cover"
                      autoPlay
                    />
                  ) : (
                    <img
                      src={imageSrc}
                      alt="Captured"
                      id="imageInput1"
                      className="h-full w-full rounded-lg shadow-signUp object-fill"
                    />
                  )}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-12 md:col-span-12 flex justify-center">
                {showCaptureButton && (
                  <>
                    <AButton
                      color="primary"
                      text="Capture Image"
                      type="button"
                      onClick={captureImage}
                    />
                    <Button onClick={toggleCamera} variant={"ghost"}>
                      {" "}
                      <MdFlipCameraIos size={32} />
                      Flip
                    </Button>
                  </>
                )}
                {GoXButton && (
                  <GoX
                    onClick={cancealImage}
                    className="hover:cursor-pointer text-exit w-10 h-5  shadow-darkshadow rounded-lg hover:scale-105"
                  />
                )}
              </div>
            </div>
          </div>
          <canvas ref={canvasRef} style={{ display: "none" }}></canvas>
        </div>

        <div className="col-span-12 md:col-span-12 lg:col-span-7 shadow-signUp rounded-2xl bg-gray-100 dark:bg-dark p-1">
          <div className="grid grid-cols-12 gap-1 p-1">
            <div className="col-span-3">
              <AinputDate
                title="DATE FROM"
                type="date"
                name="DATE_FROM"
                value={dates.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>

            <div className="col-span-3">
              <AinputDate
                title="DATE TO"
                type="date"
                name="DATE_TO"
                value={dates.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="col-span-2 mt-6">
            <Button variant={"update"} onClick={handleFilter} >Show</Button>
            </div>
          </div>

          <div className="col-span-12  ">
            <DataTable
              columns={columns}
              data={filteredData.length > 0 ? filteredData : tabledata}
              onRowDoubleClick={onRowDoubleClick}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
        </div>
        <HashloaderComponent isLoading={isLoading} />

        <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
          <DialogContent className="w-full max-w-screen-lg lg:h-[550px] md:h-[550] -mt-9">
            <DialogHeader>
              <div>
                <div className="flex space-x-2 p-1">
                  {[1, 2, 3].map((dot, index) => (
                    <span
                      key={index}
                      className={`w-4 h-4 rounded-full ${getDotColor(
                        index,
                        model.stat,
                        model.Man_Rej
                      )}`}
                    />
                  ))}
                </div>
              </div>
              <DialogTitle className="mt-2 ml-3 flex ">
                <p>Customer Details</p>
              </DialogTitle>
              <hr className="bg-body-color mx-2" />
              <DialogDescription>
                <div
                  className="p-2 "
                  style={{ maxHeight: "500px", overflowY: "scroll" }}
                >
                  <div className="grid grid-cols-12 gap-1">
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Employee Code</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {model?.EmpCode || "N/A"}
                      </span>
                    </div>

                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Employee Name</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {model?.EmpName || "N/A"}
                      </span>
                    </div>

                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">In Time</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {model?.In1 || "N/A"}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Out Time</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {model?.Out1 || "N/A"}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Designation</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {model?.EmployeeDesignation || "N/A"}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Reason</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {model?.Mipunch_Reason || "N/A"}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Remark</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {model?.MI_Remark || "N/A"}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Head Name</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {model?.head_remark_by || "N/A"}
                      </span>
                    </div>

                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Status</span>
                      <span className="w-1/12 text-center">:</span>
                      <span
                        className={getStatusColorClass(model?.AtnStatus || "")}
                      >
                        {model?.AtnStatus || "N/A"}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Head remark</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {model?.head_remark || "N/A"}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-2 mt-2"></div>

                  <div className="grid grid-cols-12 gap-2 mt-2"> </div>

                  <div className="grid grid-cols-12 gap-4 mt-3">
                    <div className="col-span-12 sm:col-span-6 flex justify-center">
                      <div className="grid grid-cols-12">
                        <div className="col-span-12">
                          <div className="text-sm  capitalize justify-center flex text-save">
                            Punch In Image
                          </div>
                        </div>
                        <div className="col-span-12 flex justify-center items-center">
                          {model?.fileIn ? (
                            <img
                              src={model?.fileIn}
                              alt="fileIn"
                              className="h-[200px] sm:w-[350px] w-full   mt-3 rounded shadow-darkshadow border-gray-300  object-contain"
                            />
                          ) : (
                            <FaImage className="h-[200px] w-[200px] mt-3 text-gray-400" />
                          )}
                        </div>
                        <div className="col-span-12 mt-1 flex justify-center font-serif">
                          <FileViewer fileLink={model?.fileIn} />
                        </div>
                      </div>
                    </div>

                    <div className="col-span-12 sm:col-span-6 flex justify-center">
                      <div className="grid grid-cols-12">
                        <div className="col-span-12">
                          <div className="text-sm  capitalize justify-center flex text-exit">
                            Punch Out Image
                          </div>
                        </div>
                        <div className="col-span-12 flex justify-center items-center">
                          {model?.fileOut ? (
                            <img
                              src={model?.fileOut}
                              alt="fileOut"
                              className="h-[200px] w-full sm:w-[350px] mt-3 rounded shadow-darkshadow border-gray-300 object-contain"
                            />
                          ) : (
                            <FaImage className="h-[200px] w-[200px] mt-3 text-gray-400" />
                          )}
                        </div>
                        <div className="col-span-12 mt-1 flex justify-center font-serif">
                          <FileViewer fileLink={model?.fileOut} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
