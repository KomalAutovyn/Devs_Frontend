"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import React, { useEffect, useRef, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Swal from "sweetalert2";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { FaUsers } from "react-icons/fa";
import SmallTitle from "@/components/atoms/smallTitle";
import SelectSearch from "@/components/atoms/Select";
import DataTable from "@/components/Templates/reactTable";
import MediumTitle from "@/components/atoms/MediumTitle";
import { MdCameraAlt, MdFlipCameraIos } from "react-icons/md";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import Image from "next/image";
import { useToast } from "@/components/ui/use-toast";
import { Router } from "next/router";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";
type MisspunchData = {
  MP_Date: string;
  Type: number | null;
  In_Time: string | null;
  Out_Time: number | null;
  MP_Reason: number | null;
  MP_Remark: number | null;
  Spl_Remark: string | null;
};

type FormData = {
  Comp_Code: string;
  Created_by: string;
  misspunchData: MisspunchData | null;
};

const getDotColor = (index, stat, isLastDotRed) => {
  if (stat == 4) {
    return isLastDotRed == "Y" ? "bg-exit" : "bg-green"; // Last dot logic
  }
  if (index < stat - 1) {
    return "bg-green"; // Green for all values below the current value
  }
  return "bg-yellow"; // Yellow by default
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

  {
    Header: "Misspunch Date",
    accessor: "Date",
    width: 10,
  },
  {
    Header: "Return Time",
    accessor: "In1",
  },
  {
    Header: "Out Time",
    accessor: "Out1",
  },
  {
    Header: "Reason",
    accessor: "Mipunch_Reason",
    width: 20,
  },
  { Header: "Remark", accessor: "MI_Remark" },
  { Header: "Spl Remark", accessor: "Spl_Remark" },
  {
    Header: "Status",
    accessor: "AtnStatus",
    //  (row) => {
    //   const trimmedAtnStatus = (row.Atnstatus || "").trim();
    //   return trimmedAtnStatus;
    // },
    width: 10,
  },
];

const Gatepass = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formdata, setFormData] = useState<FormData>({
    Created_by: user?.name || "",
    misspunchData: {
      MP_Date: null,
      Type: null,
      In_Time: null,
      Out_Time: null,
      MP_Reason: null,
      MP_Remark: null,
      Spl_Remark: null,
    },
  });

  const [showSpl_Remark, setShowSpl_Remark] = useState(false);

  const [tabledata, setTabledata] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [MPList, setMPList] = useState([]);
  const [MPRemarksList, setMPRemarksList] = useState([]);

  const [imageSrc, setImageSrc] = useState<string>("");
  const [imageSrc1, setImageSrc1] = useState<string>("");

  const [punchIn, setPunchIn] = useState(null);
  const [punchOut, setPunchOut] = useState(null);

  const [status, setStatus] = useState("0");
  const [cameraFacingMode, setCameraFacingMode] = useState<
    "user" | "environment"
  >("environment");
  const [MissPunchData, setMissPunchData] = useState<MisspunchData>({
    MP_Date: null,
    Type: null,
    In_Time: null,
    Out_Time: null,
    MP_Reason: null,
    MP_Remark: null,
  });
  const handleTableClick = (row: MisspunchData) => {
    console.log(row, "row");
    setIsDialogOpen(true);
    setMissPunchData(row);
  };
  useEffect(() => {
    stopMediaStream();
    console.log(formdata.misspunchData?.Type);
    if (formdata.misspunchData?.Type !== null) {
      getMediaStream();
    } else {
      stopMediaStream();
    }
  }, [formdata?.misspunchData?.Type]);

  const [FROMDATE, setCirrentdate] = useState(
    new Date(new Date().setMonth(new Date().getMonth() - 1))
      .toISOString()
      .substring(0, 10)
  );

  const [TODATE, setOneMonthAgo] = useState(
    new Date().toISOString().substring(0, 10)
  );

  useEffect(() => {
    employeeview();
  }, []);

  const getMediaStream = () => {
    const constraints = {
      video: {
        facingMode: cameraFacingMode,
      },
    };
    navigator.mediaDevices
      .getUserMedia(constraints)
      .then((mediaStream) => {
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      })
      .catch((error) => {
        console.error("Error accessing camera:", error);
      });
  };

  const stopMediaStream = () => {
    if (stream) {
      console.log(stream, "streamssss");
      stream.getTracks().forEach((track) => {
        track.stop();
      });
      setStream(null); // Assuming setStream is a state setter function
    }
  };

  useEffect(() => {
    const handleRouteChange = () => {
      stopMediaStream();
    };
    Router.events.on("routeChangeStart", handleRouteChange);
    return () => {
      Router.events.off("routeChangeStart", handleRouteChange);
      stopMediaStream();
    };
  }, [Router.events, stream]);
  const handleCameraToggle = () => {
    setCameraFacingMode((prevMode) =>
      prevMode === "environment" ? "user" : "environment"
    );
  };

  const handleCapture = () => {
    if (formdata.misspunchData?.Type == 3) {
      setPunchIn(null);
      setPunchOut(null);
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current?.videoWidth || 0;
      canvas.height = videoRef.current?.videoHeight || 0;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(
          videoRef.current as HTMLVideoElement,
          0,
          0,
          canvas.width,
          canvas.height
        );
        if (!punchIn) {
          const capturedImage = canvas.toDataURL("image/png");
          setImageSrc1(capturedImage);
          canvas.toBlob(async (blob) => {
            // Create a File object from the Blob
            const file = new File([blob], "mispunch.png", {
              type: "image/png",
            });

            setPunchIn(file);
          });
        } else {
          const capturedImage = canvas.toDataURL("image/png");
          setImageSrc(capturedImage);
          canvas.toBlob(async (blob) => {
            // Create a File object from the Blob
            const file = new File([blob], "mispunch.png", {
              type: "image/png",
            });
            setPunchOut(file);
          });
        }
      }
    } else if (formdata.misspunchData?.Type == 2) {
      setPunchIn(null);
      setPunchOut(null);
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current?.videoWidth || 0;
      canvas.height = videoRef.current?.videoHeight || 0;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(
          videoRef.current as HTMLVideoElement,
          0,
          0,
          canvas.width,
          canvas.height
        );
        const capturedImage = canvas.toDataURL("image/png");
        setImageSrc(capturedImage);
        canvas.toBlob(async (blob) => {
          // Create a File object from the Blob
          const file = new File([blob], "mispunch.png", {
            type: "image/png",
          });
          // Now you can store the File object in a variable for later use
          setPunchOut(file);
        });
      }
    } else if (formdata.misspunchData?.Type == 1) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current?.videoWidth || 0;
      canvas.height = videoRef.current?.videoHeight || 0;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(
          videoRef.current as HTMLVideoElement,
          0,
          0,
          canvas.width,
          canvas.height
        );
        if (!punchIn) {
          setPunchIn(null);
          setPunchOut(null);
          const capturedImage = canvas.toDataURL("image/png");
          setImageSrc1(capturedImage);
          canvas.toBlob(async (blob) => {
            // Create a File object from the Blob
            const file = new File([blob], "mispunch.png", {
              type: "image/png",
            });

            setPunchIn(file);
          });
        }
      }
    }
  };

  const type = [
    { value: 1, label: "Punch In" },
    { value: 2, label: "Punch Out" },
    { value: 3, label: "Both" },
  ];

  useEffect(() => {
    const getMPRemarksList = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_URL}/mobile/getMPRemarksList`,
          {
            params: {
              Comp_Code: "demo",
            },
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setMPRemarksList(response.data?.Result);
      } catch (error) {
        console.error("Error fetching MP remarks list:", error);
      }
    };

    getMPRemarksList();
  }, []);

  useEffect(() => {
    const getMPList = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_URL}/mobile/getMPList`,
          {
            params: {
              Comp_Code: "demo",
            },
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        console.log(response.data.Result);
        setMPList(response.data?.Result);
      } catch (error) {
        console.error("Error fetching MP remarks list:", error);
      }
    };

    getMPList();
  }, []);

  const handleInputChange = (name: string, value: any) => {
    if (name === "MP_Remark" && value == 8) {
      setShowSpl_Remark(true);
    } else if (name === "MP_Remark" && value != 8) {
      setShowSpl_Remark(false);
    }
    setFormData((prevData) => ({
      ...prevData,
      misspunchData: {
        ...prevData.misspunchData,
        [name]: value,
      },
    }));
  };

  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
  };

  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };

  const submitbtn = async () => {
    if (formdata.misspunchData.MP_Date == null) {
      toast({
        title: "Please Select  MisPunch Date",
        variant: "destructive",
      });
      return;
    }
    const status = MPList.find(
      (status) => status?.value == formdata.misspunchData?.MP_Reason
    );
    console.log(status, "staus ssskasl");
    if (status?.label == "LEAVE WITHOUT PAY (LWP)") {
      // formdata.misspunchData.In_Time =
    } else {
      if (formdata.misspunchData?.Type == null) {
        toast({
          title: "Please Select Misspunch Type",
          variant: "destructive",
        });
        return;
      }
      if (
        formdata.misspunchData.In_Time == null &&
        formdata.misspunchData?.Type == "1"
      ) {
        toast({
          title: "Please Select  In Time",
          variant: "destructive",
        });
        return;
      } else if (
        formdata.misspunchData?.Out_Time == null &&
        formdata.misspunchData?.Type == "2"
      ) {
        toast({
          title: "Please Select  Out Time",
          variant: "destructive",
        });
        return;
      } else if (
        formdata.misspunchData?.Type == "3" &&
        (formdata.misspunchData?.Out_Time == null ||
          formdata.misspunchData?.In_Time == null)
      ) {
        toast({
          title: "Please Select In /Out TIme",
          variant: "destructive",
        });
        return;
      } else if (formdata.misspunchData?.MP_Reason == null) {
        toast({
          title: "Please Select Mispunch Reason",
          variant: "destructive",
        });
        return;
      } else if (formdata.misspunchData?.MP_Remark == null) {
        toast({
          title: "Please Select Mispunch Remark",
          variant: "destructive",
        });
        return;
      } else if (
        formdata.misspunchData?.MP_Remark == 8 &&
        (formdata.misspunchData?.Spl_Remark == null ||
          formdata.misspunchData?.Spl_Remark == "")
      ) {
        toast({
          title: "Please Enter Mispunch Remark",
          variant: "destructive",
        });
        return;
      }
    }

    console.log(formdata.misspunchData.Spl_Remark, "sdkmdsm");
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/AddMispunchRequest_New`,
        {
          params: {
            Comp_Code: user?.Comp_Code,
            MP_Date: formdata.misspunchData.MP_Date,
            In_Time: formdata.misspunchData.In_Time,
            Out_Time: formdata.misspunchData.Out_Time,
            MP_Reason: formdata.misspunchData.MP_Reason,
            MP_Remark: formdata.misspunchData.MP_Remark,
            Spl_Remark: formdata.misspunchData.Spl_Remark,
            AMR_EMPCODE: user?.EMPCODE,
            EMP_NAME: user?.name,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (result.status === 200) {
        if (!punchIn && !punchOut) {
          stopMediaStream();
          await employeeview();
          setImageSrc("");
          setImageSrc1("");
          setPunchIn(null);
          setPunchOut(null);
          setFormData({
            misspunchData: {
              MP_Date: null,
              Type: null,
              In_Time: null,
              Out_Time: null,
              MP_Reason: null,
              MP_Remark: null,
              Spl_Remark: null,
            },
          });
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "Misspunch added without Images",
          });
          return;
        }
        const formData = new FormData();
        // Append the images to the FormData object
        formData.append("punchIn", punchIn); // Change 'image1' to your desired key name
        formData.append("punchOut", punchOut); // Change 'image2' to your desired key name
        formData.append("Comp_Code", user?.Comp_Code);
        formData.append("empCode", user?.EMPCODE);
        formData.append("date", formdata.misspunchData.MP_Date);
        try {
          // Make the POST request using Axios
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/mobile/uploadMisspunch`,
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data", // Make sure to set the correct content type
                compcode: user?.Comp_Code,
                name: user?.name,
              },
            }
          );
          if (response.status === 200) {
            stopMediaStream();
            await employeeview();
            setImageSrc("");
            setImageSrc1("");
            setPunchIn(null);
            setPunchOut(null);
            setFormData({
              misspunchData: {
                MP_Date: null,
                Type: null,
                In_Time: null,
                Out_Time: null,
                MP_Reason: null,
                MP_Remark: null,
                Spl_Remark: null,
              },
            });
            console.log(response?.data, "message");
            console.log(response?.data?.Message, "message");
            Swal.fire({
              icon: "success",
              title: "Success!",
              text: result?.data?.Message,
            });
          }
        } catch (error) {
          stopMediaStream();
          console.log(error, "error");
          Swal.fire({
            icon: "error",
            title: "Error!",
            text: "Error while submitting request please try again later",
          });
        }
      } else {
        Swal.fire({
          icon: "warning",
          title: "Warning!",
          text: result?.data?.Message
            ? result?.data?.Message
            : "Your request  Cannot be submitted.",
        });
        await employeeview();
        setPunchIn(null);
        setPunchOut(null);
        setFormData({
          misspunchData: {
            MP_Date: null,
            Type: null,
            In_Time: null,
            Out_Time: null,
            MP_Reason: null,
            MP_Remark: null,
            Spl_Remark: null,
          },
        });
        setImageSrc("");
        setImageSrc1("");
      }
    } catch (error) {
      stopMediaStream();
      Swal.fire({
        icon: "error",
        title: "error!",
        text: error?.response?.data?.Message
          ? error?.response?.data?.Message
          : "Error while submitting request please try again later",
      });
      console.error("Error occurred while making the get request:", error);
    }
  };
  const handleFileChange = (event: any) => {
    setPunchOut(null);
    const file = event.target.files[0];
    setPunchOut(file);
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();

      reader.onload = (e) => {
        setImageSrc(e.target.result);
      };

      reader.readAsDataURL(file);
    } else {
      setImageSrc(null);
    }
  };
  const handleFileChange1 = (event: any) => {
    setPunchIn(null);
    const file = event.target.files[0];
    setPunchIn(file);
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();

      reader.onload = (e) => {
        setImageSrc1(e.target.result);
      };

      reader.readAsDataURL(file);
    } else {
      setImageSrc1(null);
    }
  };

  const employeeview = async () => {
    setTabledata([]);
    setIsLoading(true);
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getMispunch_Employee_new`,
        {
          params: {
            EMPCODE: user?.EMPCODE,
            StartDate: FROMDATE,
            EndDate: TODATE,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setTabledata(result.data.Result);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    } finally {
      setIsLoading(false);
    }
  };
  // console.log(user,"jjjjjj");

  return (
    <main className="grid grid-cols-12 gap-2 p-2">
      <div className="col-span-12 lg:col-span-4 ">
        <div className="justify-center">
          <Card className={cn("w-full")}>
             <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex items-center justify-between py-2 ">
                <FaUsers size={34} className="" title="Payroll" />
                <Button
                  variant={"save"}
                  className="cursor-pointer"
                  onClick={submitbtn}
                >
                  Generate Request{" "}
                </Button>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2">
              <div className="col-span-12 xl:col-span-10 md:col-span-10 md:gap-2">
                <div className="p-1">
                  <SmallTitle text={` REQUEST`} />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 my-2">
                <hr className="bg-body-color" />
              </div>

              <div className="col-span-6 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1">
                  <Ainput
                    type={"date"}
                    title={"Misspunch Date"}
                    name={"MP_Date"}
                    handleInputChange={handleInputChange}
                    value={formdata?.misspunchData?.MP_Date}
                  />
                </div>
              </div>

              <div className="col-span-6 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1">
                  <SelectSearch
                    title="Type"
                    options={type}
                    name="Type"
                    selectedValue={formdata.misspunchData?.Type}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1">
                  <SelectSearch
                    title="Misspunch Reason"
                    options={MPList}
                    name="MP_Reason"
                    selectedValue={formdata.misspunchData?.MP_Reason}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1">
                  <SelectSearch
                    title="Misspunch Remark"
                    options={MPRemarksList}
                    name="MP_Remark"
                    selectedValue={formdata.misspunchData?.MP_Remark}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>
              {showSpl_Remark && (
                <div className="col-span-12 md:gap-2">
                  <Ainput
                    type={"text"}
                    title={"Enter Misspunch Remark"}
                    name={"Spl_Remark"}
                    handleInputChange={handleInputChange}
                    value={formdata?.misspunchData?.Spl_Remark}
                  />
                </div>
              )}

              {(formdata.misspunchData?.Type == 1 ||
                formdata.misspunchData?.Type == 3) && (
                <div
                  className={`col-span-12  md:col-span-6 md:gap-2 ${
                    formdata.misspunchData?.Type == 1
                      ? "xl:col-span-12"
                      : "xl:col-span-6"
                  }`}
                >
                  <div className="p-1">
                    <Ainput
                      type={"time"}
                      title={"In Time"}
                      name={"In_Time"}
                      handleInputChange={handleInputChange}
                      value={formdata.misspunchData?.In_Time} // Assuming In_Time is stored in formdata.misspunchData
                    />
                  </div>
                </div>
              )}
              {(formdata.misspunchData?.Type == 2 ||
                formdata.misspunchData?.Type == 3) && (
                <div
                  className={`col-span-12  md:col-span-6 md:gap-2 ${
                    formdata.misspunchData?.Type == 2
                      ? "xl:col-span-12"
                      : "xl:col-span-6"
                  }`}
                >
                  <div className="p-1">
                    <Ainput
                      type={"time"}
                      title={"Out Time"}
                      name={"Out_Time"}
                      handleInputChange={handleInputChange}
                      value={formdata.misspunchData?.Out_Time} // Assuming Out_Time is stored in formdata.misspunchData
                    />
                  </div>
                </div>
              )}

              <div className="col-span-12 md:gap-2">
                <div className="col-span-12 flex flex-wrap justify-start">
                  <div
                    className={`mx-auto my-3 ${
                      formdata.misspunchData?.Type == 1
                        ? "col-span-12"
                        : formdata.misspunchData?.Type == 2
                        ? "hidden"
                        : formdata.misspunchData?.Type == 3
                        ? "col-span-12 text-center justify-center"
                        : "" // Add any other condition if needed
                    }`}
                  >
                    <label className="bg-gray dark:bg-dark flex h-36 items-center bg-white justify-center border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600 w-[185px]">
                      {!imageSrc1 ? (
                        <span className="text-gray-500 dark:text-gray-400 ">
                          <svg
                            className="w-12 ml-4 h-6 text-gray-800 dark:text-white"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fillRule="evenodd"
                              d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="ml-[-10px] bottom-1 bg-gray dark:bg-dark">
                            Upload Image
                          </span>
                        </span>
                      ) : (
                        <img
                          src={imageSrc1}
                          alt="Uploaded"
                          className="h-full w-full rounded-lg object-contain"
                        />
                      )}
                      <input
                        type="file"
                        className="hidden"
                        accept="image/png, image/jpeg, image/jpg"
                        onChange={handleFileChange1}
                      />
                    </label>
                  </div>
                  <div
                    className={`mx-auto my-3 ${
                      formdata.misspunchData?.Type == 1
                        ? "hidden"
                        : formdata.misspunchData?.Type == 2
                        ? "col-span-12"
                        : formdata.misspunchData?.Type == 3
                        ? "col-span-12 text-center justify-center"
                        : "" // Add any other condition if needed
                    }`}
                  >
                    <label className="bg-gray dark:bg-dark flex h-36 items-center bg-white justify-center border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600 w-[185px]">
                      {!imageSrc ? (
                        <span className="text-gray-500 dark:text-gray-400 ">
                          <svg
                            className="w-12 ml-4 h-6 text-gray-800 dark:text-white"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fillRule="evenodd"
                              d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="ml-[-10px] bottom-1 bg-gray dark:bg-dark">
                            Upload Image
                          </span>
                        </span>
                      ) : (
                        <img
                          src={imageSrc}
                          alt="Uploadeding"
                          className="h-full w-full rounded-lg object-contain"
                        />
                      )}
                      <input
                        type="file"
                        className="hidden"
                        accept="image/png, image/jpeg, image/jpg"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                </div>
              </div>
              <div className="col-span-12 mt-2 md:col-span-6">
                <video ref={videoRef} autoPlay playsInline muted></video>
              </div>
              <div className="col-span-12 mt-2 flex justify-between">
                <div className="col-span-6  justify-center">
                  <Button onClick={handleCapture} variant={"ghost"}>
                    <MdCameraAlt size={32} />
                    Capture
                  </Button>
                </div>
                <div className="col-span-6  justify-center">
                  <Button onClick={handleCameraToggle} variant={"ghost"}>
                    <MdFlipCameraIos size={32} />
                    Flip
                  </Button>
                  {""}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-8">
        <div className="justify-center ">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex items-center justify-start py-1">
                <FaUsers size={34} className="" title="Payroll" />
                <MediumTitle text="Your Misspunch" />
                <div className="flex ms-auto">
                  <Button
                    variant={"print"}
                    onClick={() => {
                      history.back();
                    }}
                  >
                    Back
                  </Button>
                </div>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-6 lg:col-span-2 md:col-span-3 sm:col-span-6 ml-2">
                <Ainput
                  value={FROMDATE}
                  name="FROMDATE"
                  type={"date"}
                  title={"Date From"}
                  handleInputChange={handlecurrentdate}
                />
              </div>
              <div className="col-span-6 lg:col-span-2 md:col-span-3 sm:col-span-6 ml-2">
                <Ainput
                  value={TODATE}
                  name="TODATE"
                  type={"date"}
                  title={"Date To "}
                  handleInputChange={OneMonthagodate}
                />
              </div>
              <div className="col-span-12 mb-2 lg:col-span-2 md:col-span-3 sm:col-span-6">
                <Button
                  variant={"save"}
                  className="mt-6 ml-3"
                  onClick={employeeview}
                >
                  Show Data
                </Button>
              </div>
              <div className="col-span-12 xl:col-span-12 ">
                <DataTable
                  columns={columns}
                  data={tabledata}
                  onRowDoubleClick={handleTableClick}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                  height={"450px"}
                />
                <div
                  className={`${formdata.misspunchData?.Type ? "py-3" : ""}`}
                ></div>
              </div>
            </CardContent>
          </Card>
        </div>
        <HashloaderComponent isLoading={isLoading} />
        <div className="col-span-12 mt-2 justify-start text-start">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-full max-w-screen-lg lg:h-[550px] md:h-[600px] p-4">
              <DialogHeader>
                <div>
                  <div className="flex space-x-2 ">
                    {[1, 2, 3].map((dot, index) => (
                      <span
                        key={index}
                        className={`w-4 h-4 rounded-full ${getDotColor(
                          index,
                          MissPunchData.stat,
                          MissPunchData.Man_Rej
                        )}`}
                      />
                    ))}
                  </div>
                </div>
                <DialogTitle>{MissPunchData.EmpName} ' s Details</DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div
                    className="grid grid-cols-12 gap-1"
                    style={{ maxHeight: "500px", overflowY: "scroll" }}
                  >
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Date </span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.Date}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left"> Employee Code </span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.EmpCode}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left"> Employee Name</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.EmpName}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Designation</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.EmployeeDesignation}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left font-bold">In Time</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.In1}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left font-bold">
                        Out Time
                      </span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.Out1}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left">Misspunch Reason</span>
                      <span className="w-1/12 text-center  ">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.Mipunch_Reason}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left ">Misspunch Remark</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.MI_Remark}
                      </span>
                    </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left f">Head Remark By</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.head_remark_by}
                      </span>
                    </div>

                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                      <span className="w-1/3 text-left f">Head Remark</span>
                      <span className="w-1/12 text-center">:</span>
                      <span className="w-2/3 text-left">
                        {MissPunchData.head_remark}
                      </span>
                    </div>
                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start">
                      Date :{"   " + MissPunchData.Date}
                    </div> */}
                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start">
                      Employee Code :{"   " + MissPunchData.EmpCode}
                    </div> */}
                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start">
                      Employee Name :{"   " + MissPunchData.EmpName}
                    </div> */}
                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start">
                      Employee Designation:
                      {"   " + MissPunchData.EmployeeDesignation}
                    </div> */}

                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 font-bold text-start">
                      In Time:
                      {"   " + MissPunchData.In1}
                    </div> */}
                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 font-bold text-start">
                      Out Time:
                      {"   " + MissPunchData.Out1}
                    </div> */}

                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start">
                      Misspunch Reason:
                      {"   " + MissPunchData.Mipunch_Reason}
                    </div> */}

                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start">
                      Misspunch Remark:
                      {"   " + MissPunchData.MI_Remark}
                    </div> */}
                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start">
                      Head Remark By:
                      {"   " + MissPunchData.head_remark_by}
                    </div> */}
                    {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start">
                      Head Remark:
                      {"   " + MissPunchData.head_remark}
                    </div> */}
                    {MissPunchData.fileIn ? (
                      <div className="col-span-6 xl:col-span-6 md:col-span-6 mt-1 text-save">
                        In:
                        <Image
                          src={MissPunchData.fileIn ? MissPunchData.fileIn : ""}
                          width={200}
                          height={200}
                        ></Image>
                      </div>
                    ) : (
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 text-save">
                        In:
                      </div>
                    )}
                    {MissPunchData.fileOut ? (
                      <div className="col-span-6 xl:col-span-6 md:col-span-6 mt-1 text-exit">
                        Out:
                        <Image
                          src={
                            MissPunchData.fileOut ? MissPunchData.fileOut : ""
                          }
                          width={200}
                          height={200}
                        ></Image>
                      </div>
                    ) : (
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 text-exit">
                        Out:
                      </div>
                    )}
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </main>
  );
};

export default Gatepass;
