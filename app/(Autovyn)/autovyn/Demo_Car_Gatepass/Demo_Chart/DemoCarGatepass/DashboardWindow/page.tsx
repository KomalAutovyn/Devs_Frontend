"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { FaEllipsisH, FaUsers } from "react-icons/fa";
import { Car, BadgeCheck, Wallet } from "lucide-react";
import {
  LuClipboardCheck,
  LuClipboardX,
  LuClock,
  LuTrendingDown,
  LuTrendingUp,
} from "react-icons/lu";
import Swal from "sweetalert2";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function showSideAlert(message, type) {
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

const dashoardwindow = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [fullData, setfullData] = useState([]);
  const [available, setavailable] = useState([]);
  const [unavailable, setunavailable] = useState([]);
  const [progress, setprogress] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [data1, setdata1] = useState([]);
  const [selectedCard, setSelectedCard] = useState("AVAILABLE");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [status, setStatus] = useState(1);
  const [Filter, setFilter] = useState([]);
  const [dates, setDates] = useState({
    Image: null,
  });

  interface DemoCar {
    UTD: number | null;
    EmpName: string | null;
    CUSTOMER_NAME: string | null;
    GP_TYPE: string | null;
    DRIVER_NAME: string | null;
    DRIVER_NUMBER: string | null;
    ACT_OUT_TIME: string | null;
    REMARK: string | null;
    Department_Type: string | null;
    Location: string | null;
    Created_By: string | null;
  }
  const intialDemoCar: DemoCar = {
    UTD: null,
    EmpName: null,
    CUSTOMER_NAME: null,
    GP_TYPE: null,
    DRIVER_NAME: null,
    DRIVER_NUMBER: null,
    ACT_OUT_TIME: null,
    REMARK: null,
    Department_Type: null,
    Location: null,
    Created_By: user?.name,
  };

  const [selectedRow, setSelectedRow] = useState<DemoCar>(intialDemoCar);

  const fetchCarDetails = async (veh_regno) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/getEmpDetails`,
        {
          VEH_REG: veh_regno,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const carDetails = response.data.Result;
      console.log(carDetails, "carDetails");
      setSelectedRow({
        ...selectedRow,
        EmpName: carDetails?.EmpName,
        CUSTOMER_NAME: carDetails?.CUSTOMER_NAME,
        GP_TYPE: carDetails?.GP_TYPE,
        DRIVER_NAME: carDetails?.DRIVER_NAME,
        DRIVER_NUMBER: carDetails?.DRIVER_NUMBER,
        ACT_OUT_TIME: carDetails?.ACT_OUT_TIME,
        REMARK: carDetails?.REMARK,
        Department_Type: carDetails?.Department_Type,
      });

      setIsDialogOpen(true); // Open the dialog after the API call is successful
    } catch (error) {
      console.error("Error fetching car details:", error);
      // Handle error (e.g., show a message to the user)
    }
  };

  const BankItem = ({ name, car }) => {
    const router = useRouter();
    const handleRowDoubleClick = () => {
      const branches = Array.isArray(user?.branch)
    ? user.branch
    : typeof user?.branch === "string"
    ? user.branch.split(",")
    : [];

  if (branches.length > 1) {
    showSideAlert("Select only one Branch and refresh", "info");
    return;
  }

  console.log(branches,'branchesbranchesbranches')

  if (car?.available == null) {
        // Check if car is not unavailable
        router.push(
          `/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass?veh_regno=${car?.veh_regno}`
        );
      } else {
        // showSideAlert("This is car is unavailable", "info");
        fetchCarDetails(car?.veh_regno);
        return;
      }
    };

    const handleFileChange = (event) => {
      const file = event.target.files[0];
      setDates((prevData) => ({
        ...prevData,
        Image: file,
      }));
    };

    const updatedataimage = async (veh_regno) => {
      if (!dates.Image) {
        toast({
          title: "Select Image To Upload",
          variant: "destructive",
        });
        return;
      }

      try {
        const formdata1 = new FormData();
        formdata1.append("veh_regno", veh_regno || "");
        formdata1.append("name", user?.name || "");
        formdata1.append("Image", dates.Image);

        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/DemoCar/uploadedCarImageDirect`,
          formdata1,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              compcode: user?.Comp_Code || "",
              name: user?.name,
            },
          }
        );
        if (dates.Image) {
          Swal.fire({
            icon: "success",
            title: "Image Uploaded Successfully",
          });
        }
        await api();
        setDates({
          Image: null,
        });
      } catch (error) {
        toast({
          title: error.response?.data?.Message || "Error occurred",
          variant: "destructive",
        });
        console.error("Error uploading image:", error);
      }
    };

    console.log(user?.role1,'user?.role1user?.role1user?.role1')
    return (
      <div className="col-span-12 lg:col-span-3 md:col-span-6 sm:col-span-12 dark:border-gray-600 p-4 rounded-lg mb-4 bg-white dark:bg-primary dark:bg-opacity-10 cursor-pointer shadow-md transition-transform duration-300 hover:shadow-xl hover:bg-blue-50 hover:translate-y-[-3px]">
        <span
          className={
            car?.available === "1"
              ? "text-yellow flex items-center gap-x-2"
              : car?.available === "0"
              ? "text-exit flex items-center gap-x-2"
              : "text-save flex items-center gap-x-2"
          }
        >
          <FaEllipsisH className="ellipsis" size={40} />
          {car?.available === "1"
            ? "IN PROGRESS"
            : car?.available === "0"
            ? "UNAVAILABLE"
            : "AVAILABLE"}
        </span>
        <div className="flex items-center justify-center">
          <div className="w-64 h-64 relative" onClick={handleRowDoubleClick}>
            <Image
              src={
                car?.Image
                  ? `https://erp.autovyn.com/backend/fetch?filePath=${car?.Image}`
                  : "/newww.png"
              }
              alt={car?.label}
              className="object-contain w-full h-full"
              width={400}
              height={400}
            />
          </div>
        </div>
        <div className="mt-4">
          <h2 className="text-xl font-semibold">{car?.label}</h2>
          <p className="text-base font-semibold text-gray-600 dark:text-gray-400">
            Vehicle Registration No: {car?.veh_regno}
          </p>
          <p className="text-base font-semibold text-gray-600 dark:text-gray-400">
          Registered Branch: {car?.godw_name}
          </p>
          <p className="text-base font-semibold text-gray-600 dark:text-gray-400">
            Kilometers Driven: {car?.km_driven}
          </p>
          {user?.role1.includes("11.1.1") && (
            <div className="grid grid-cols-12 gap-4 mt-5">
              <div className="xl:col-span-8 lg:col-span-6 col-span-6">
                <input
                  type="file"
                  title="upload Document"
                  name="uploadDoc"
                  onChange={(event) => handleFileChange(event)}
                  className="w-full h-9 rounded-md dark:bg-input border border-grey bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
              </div>
              <div className="xl:col-span-4 lg:col-span-6 col-span-6 flex justify-end">
                <Button
                  variant={
                    car?.available === "0"
                      ? "print"
                      : car?.available === "1"
                      ? "save"
                      : "update"
                  }
                  onClick={() => updatedataimage(car?.veh_regno)}
                  className="text-xs px-8 w-full"
                >
                  UPLOAD
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
  const BankList = ({ data, searchInput }) => {
    const filteredData = data.filter((item) => {
      const searchLower = searchInput.toLowerCase();
      return (
        item?.label?.toLowerCase()?.includes(searchLower) ||
        item?.veh_regno?.toLowerCase()?.includes(searchLower)
      );
    });

    return (
      <div className="grid grid-cols-12 w-full mt-4 rounded-lg gap-2">
        {filteredData?.map((item, index) => (
          <BankItem key={index} name={item.label} car={item} />
        ))}
      </div>
    );
  };

  const api = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/Demogatepassdashboard`,
        {
          loc_code: user?.branch,
          FinalEmp_Loc: user?.FinalEmp_Loc,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data, "a");
      setfullData(result.data.Result);
      setavailable(filterData(result.data.Result, "2"));
      setunavailable(filterData(result.data.Result, "0"));
      setprogress(filterData(result.data.Result, "1"));
      setdata1(filterData(result.data.Result, "2"));
    } catch (error) {
      console.error("Error fetching data:", error);
      // Handle errors, e.g., display an error message to the user
    }
  };

  function filterData1(dataArray, status) {
    if (status == "0") {
      // Filter where Car is not available
      return dataArray.filter((item) => item.Department_Type == "0");
    } else if (status == "1") {
      // Filter where Car is available
      return dataArray.filter((item) => item.Department_Type == "1");
    } else if (status == "2") {
      // Filter where cas is IN PROGRESS
      return dataArray.filter((item) => item.Department_Type == "2");
    }
  }

  const handleselectchange = (name: string, value: number) => {
    const result = filterData1(fullData, value);
    setavailable(filterData(result, "2"));
    setunavailable(filterData(result, "0"));
    setprogress(filterData(result, "1"));
    setSelectedCard("AVAILABLE");
    setdata1(filterData(result, "2"));
  };

  useEffect(() => {
    api();
  }, []);

  function filterData(dataArray, status) {
    if (status === "0") {
      // Filter where Car is not available
      return dataArray.filter((item) => item.available === "0");
    } else if (status === "1") {
      // Filter where Car is available
      return dataArray.filter((item) => item.available === "1");
    } else if (status === "2") {
      // Filter where cas is IN PROGRESS
      return dataArray.filter((item) => item.available === null);
    }
  }

  const RenderDataCard = ({
    title,
    icon,
    currentValue,
    previousValue,
    color,
    selected,
    onClick,
  }) => {
    const handleClick = () => {
      onClick(title); // Call onClick handler with the title when clicked
    };
    return (
      <div
        className={`col-span-12 lg:col-span-4 bg-white dark:bg-primary dark:bg-opacity-10 md:col-span-4 sm:col-span-12 rounded-lg shadow-md p-3 flex justify-center items-center gap-4 mt-2 ${
          selected ? `border border-primary ` : " "
        }`}
        onClick={handleClick}
      >
        <div className="w-3/4 ">
          <p className=" text-2xl font-semibold   capitalize  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {icon}
            <p className={`text-2xl text-${color}`}>{currentValue}</p>
          </p>
          <p className="text-gray-600  font-semibold dark:text-gray-400  capitalize text-xs flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {title}
          </p>
        </div>
        <div className="w-1/4 flex items-center gap-x-2">
          {previousValue}
          <div></div>
        </div>
      </div>
    );
  };

  const handleCardClick = (title) => {
    console.log(`Clicked on ${title}`);
    setSelectedCard(title);
    if (title === "AVAILABLE") {
      setdata1(available);
    } else if (title === "UNAVAILABLE") {
      setdata1(unavailable);
    } else if (title === "IN PROGRESS") {
      setdata1(progress);
    }
  };

  const Inputchange = (name, value) => {
    setSelectedRow((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const option = [
    {
      value: 0,
      label: "SALES",
    },
    {
      value: 1,
      label: "SERVICES",
    },
    {
      value: 2,
      label: "OTHER",
    },
  ];

  return (
    <div>
      <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
        <div className="flex items-center justify-between">
          {/* Left Side (Icon & Title) */}
          <div className="flex items-center ">
           <Car size={34} title="car" />
            <div className="p-1">
              <MediumTitle text="Dashboard window" />
            </div>
          </div>

          {/* Right Side (Search & Dropdown) */}
          <div className="flex items-center gap-x-2">
            {/* <SelectSearch
              title=""
              options={option}
              handleInputChange={handleselectchange}
              name="Department_Type"
              className={"py-2 px-3 w-48 bg-off dark:bg-input"}
              selectedValue={selectedRow.Department_Type}
            /> */}
            <select
              name="Department_Type"
              value={selectedRow.Department_Type}
              onChange={(e) =>
                handleselectchange("Department_Type", Number(e.target.value))
              }
              className="py-2 px-3 w-48 bg-off dark:bg-input rounded-lg shadow text-grey"
            >
              {option.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="py-2 px-3 rounded-lg shadow bg-off dark:bg-input"
              placeholder="Search Car..."
            />
          </div>
        </div>
      </div>

      <div className="col-span-12">
        <div className="grid grid-cols-12 gap-4 items-center ">
          <div className="col-span-3 ">
            <RenderDataCard
              title="AVAILABLE"
              icon={<LuClipboardCheck className="text-primary" size={24} />}
              currentValue={available?.length}
              previousValue={
                <LuTrendingUp className="text-primary" size={30} />
              }
              color="primary"
              selected={selectedCard === "AVAILABLE"}
              onClick={handleCardClick}
            />
          </div>
          <div className="col-span-3 ">
            <RenderDataCard
              title="UNAVAILABLE"
              icon={<LuClipboardX className="text-exit" size={24} />}
              currentValue={unavailable?.length}
              previousValue={<LuTrendingDown className="text-exit" size={30} />}
              color="exit"
              selected={selectedCard === "UNAVAILABLE"}
              onClick={handleCardClick}
            />
          </div>
          <div className="col-span-3 ">
            <RenderDataCard
             title="IN PROGRESS"
              icon={<LuClock className="text-yellow" size={24} />}
              currentValue={progress?.length}
              previousValue={
                <LuTrendingDown className="text-yellow" size={30} />
              }
              color="yellow"
              selected={selectedCard === "IN PROGRESS"}
              onClick={handleCardClick}
            />
          </div>
        </div>
      </div>

      <div className={` col-span-12`}>
        <div className="w-full p-1">
          <BankList data={data1} searchInput={searchInput} />
        </div>
      </div>

      <div className="col-span-12 mt-2 items-center ">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-md xs:h-[470px] bg-off dark:bg-dark">
            <DialogHeader>
              <DialogTitle>Details</DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-12 text-lg gap-3 h-full p-4">
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Employee Name"
                      type="text"
                      name="EmpName"
                      value={selectedRow?.EmpName}
                      disabled
                      handleInputChange={Inputchange}
                      className="font-semibold"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Customer Name"
                      type="text"
                      name="CUSTOMER_NAME"
                      value={selectedRow?.CUSTOMER_NAME}
                      disabled
                      handleInputChange={Inputchange}
                      className="font-semibold"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Department Type"
                      type="text"
                      name="Department_Type"
                      value={selectedRow?.Department_Type}
                      disabled
                      handleInputChange={Inputchange}
                      className="font-semibold"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Gatepass Type"
                      type="text"
                      name="GP_TYPE"
                      value={selectedRow?.GP_TYPE}
                      disabled
                      handleInputChange={Inputchange}
                      className="font-semibold"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Driver Name"
                      type="text"
                      name="DRIVER_NAME"
                      value={selectedRow?.DRIVER_NAME}
                      disabled
                      handleInputChange={Inputchange}
                      className="font-semibold"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Driver Number"
                      type="text"
                      name="DRIVER_NUMBER"
                      value={selectedRow?.DRIVER_NUMBER}
                      disabled
                      handleInputChange={Inputchange}
                      className="font-semibold"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-12 xl:col-span-6">
                    <Ainput
                      title="Out Time"
                      type="text"
                      name="ACT_OUT_TIME"
                      value={selectedRow?.ACT_OUT_TIME}
                      disabled
                      handleInputChange={Inputchange}
                      className="font-semibold"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-12 xl:col-span-12">
                    <Ainput
                      title="Remark"
                      type="text"
                      name="REMARK"
                      value={selectedRow?.REMARK}
                      disabled
                      handleInputChange={Inputchange}
                      className="font-semibold"
                    />
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default dashoardwindow;
