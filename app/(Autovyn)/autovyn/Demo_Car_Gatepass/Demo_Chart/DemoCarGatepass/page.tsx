"use client";
import React, { useEffect, useState } from "react";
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
import { useCurrentUser } from "@/app/hooks/use-current-user";
import queryString from "query-string";
import { useRouter, useSearchParams } from "next/navigation";
import Fselect from "@/components/atoms/Fselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useToast } from "@/components/ui/use-toast";
import { Car, BadgeCheck, Wallet } from "lucide-react";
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

const getStatusStyles = (row) => {
  const { APPR1_STATUS, APPR2_STATUS, FINAL_STATUS } = row.original;

  if ((APPR1_STATUS == null || APPR2_STATUS == null) && FINAL_STATUS == null) {
    return { backgroundColor: "rgb(255, 255, 200)", color: "black" }; // Light yellow
  } else if (FINAL_STATUS == 1) {
    return { backgroundColor: "rgb(200, 255, 200)", color: "black" }; // Light green
  } else if (FINAL_STATUS == 0) {
    return { backgroundColor: "rgb(255, 200, 200)", color: "black" }; // Light red
  }
  return {}; // Default styles if no condition matches
};

const columns = [
  {
    Header: "Customer Name",
    accessor: "customer_name",
    width: 10,
  },
  {
    Header: "Customer Mobileno",
    accessor: "customer_mobile",
    width: 10,
  },
  {
    Header: "Model Name",
    accessor: "Model_Name",
    width: 10,
  },
  {
    Header: "Veg. Reg. No.",
    accessor: "veh_reg",
    width: 10,
  },
  {
    Header: "Last KM.",
    accessor: "last_km",
    width: 10,
  },
  {
    Header: "Driver Name",
    accessor: "driver_name",
    width: 10,
  },
  {
    Header: "Approver 1",
    accessor: "apr1_name",
    Cell: ({ row }) => (
      <div
        className={` border-2 p-1  ${
          row.original.APPR_1_STAT == 1
            ? "border-save"
            : row.original.APPR_1_STAT == 0
            ? "border-exit"
            : "border-yellow"
        }`}
      >
        {row.original.apr1_name}
      </div>
    ),
  },
  {
    Header: "Approver 2",
    accessor: "apr2_name",
    Cell: ({ row }) => (
      <div
        className={` border-2 p-1  ${
          row.original.APPR_2_STAT == 1
            ? "border-save"
            : row.original.APPR_2_STAT == 0
            ? "border-exit"
            : "border-yellow"
        }`}
      >
        {row.original.apr2_name}
      </div>
    ),
  },
];

const handleTableClick = (row) => {};

const Gatepass = () => {
  const user = useCurrentUser();
  const initaldata = {
    OutTime: new Date()
      .toLocaleTimeString("en-US", { hour12: false })
      .slice(0, 5),

    gatepass: "",
    department_type: "",
    CustomerName: "",
    Customer_Mobileno: "",
    Branch: "",
    Remark: "",
    ModelName: "",
    DriverName: "",
    veh_regno: "",
    km_driven: "",
    otp: "",
    quantity: "",
    amount: "",
    Enquiry_No: "",
    test_drive_location: "",
    test_drive_type: "",
    EMPCODE: user?.EMPCODE,
    Branch_Name: user?.branch,
  };

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(270);
  const [Error, setError] = useState("");
  const [timerId, setTimerId] = useState(null);

  const searchParams = useSearchParams();
  const { toast } = useToast();
  const search = searchParams.get("veh_regno");
  const [formdata, setFormdata] = useState(initaldata);
  const [VehType, setVehType] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [Driver, setDriver] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [errors, setErrors] = useState({});
  const [branch, setBranch] = useState([]);
  const router = useRouter();
  if (!search) {
    router.push("/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/DashboardWindow");
  }

  const FetchDocTableData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/getDocTableData`,
        {
          emp_dms_code: user?.Emp_DMS_Code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setDocTableData(result.data.DocTableData);
    } catch (error) {
      console.error("Error fetching DocTableData:", error);
    }
  };

  const AddBranch = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/Masters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setBranch(result.data.branch);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    AddBranch();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/DemoCar/Demogatepassdashboard`,
          {
            loc_code: user?.branch,
            veh_regno: search,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        if (result.data.Result) {
          const carData = result.data.Result[0];
          console.log(carData, "carData");

          const departmentType = carData.Department_Type; // Get department type

          // Determine gatepass options
          let VehType = [];
          if (departmentType == "0") {
            VehType = optionSales;
          } else if (departmentType == "1") {
            VehType = optionServices;
          } else if (departmentType == "2") {
            VehType = optionOthers;
          }

          setFormdata((prevData) => ({
            ...prevData,
            veh_regno: carData.veh_regno,
            km_driven: carData.km_driven,
            ModelName: carData.label,
            Modelvalue: carData.value,
            department_type: carData.Department_Type,
            gatepass: carData.Veh_Type,
          }));

          setVehType(VehType);
        }
      } catch (err) {
        console.error(err);
      }
    };

    if (search) {
      fetchData();
    }
  }, [search]);

  const Drivername = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/modelnamefetch`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "result.data");
      setDriver(result.data?.Driver);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    Drivername();
    employeeview();
    FetchDocTableData();
  }, []);

  const Inputchange = (name, value) => {
    setFormdata((prevData) => {
      let updatedData = { ...prevData, [name]: value };

      if (name === "gatepass") {
        // Clear dependent fields when gatepass is changed
        updatedData = {
          ...updatedData,
          Branch: "",
          test_drive_type: "",
          test_drive_location: "",
          quantity: "",
          amount: "",
        };
      }

      return updatedData;
    });
  };

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const handleInputChange1 = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    let isValid = true;
    if (!value.trim()) {
      isValid = true;
    } else if (name === "Customer_Mobileno") {
      isValid = validateMobile(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value.trim() ? !isValid : true,
    }));
  };

  function handleInputChange(name, value) {
    if (/^[a-zA-Z\s]*$/.test(value) || value === "") {
      setFormdata((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    } else {
      showSideAlert("Please enter only alphabets", "Oops...");
    }
  }

  const [otp, setOtp] = useState(""); // State to store OTP input
  const [otpSent, setOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [DocTableData, setDocTableData] = useState([]);
  const [dates, setDates] = useState({
    Image: null,
  });

  const [falg, setFalg] = useState(true);
  const [sentOtp, setSentOtp] = useState("");

  const handleSendOtp = async () => {
    setTimeRemaining(270);
    setError("");

    try {
      // Validations
      if (user?.EMPCODE == "0") {
        showSideAlert("Please Enter Employee Code", "info");
        return;
      }
      if (!formdata.gatepass) {
        showSideAlert("Please select Gatepass Type", "info");
        return;
      }
      if (formdata.Branch === user?.branch) {
        showSideAlert(
          "Please select a Different Branch From the Login Branch",
          "info"
        );
        return;
      }
      if (!formdata.CustomerName) {
        showSideAlert("Please select Customer Name", "info");
        return;
      }
      if (!formdata.Customer_Mobileno) {
        showSideAlert("Please select Customer MobilNo.", "info");
        return;
      }
      if (!formdata.DriverName) {
        showSideAlert("Please select Driver Name", "info");
        return;
      }

      const isValidMobile = validateMobile(formdata.Customer_Mobileno);
      if (!isValidMobile) {
        showSideAlert("Invalid Mobile Number", "info");
        return;
      }

      // API Call
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/sendOtp`,
        { Customer_Mobileno: formdata.Customer_Mobileno },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("Response data:", response.data);

      if (response.data.Status) {
        setIsDialogOpen(true);
        showSideAlert("OTP sent successfully to the mobile number.", {
          type: "success",
        });

        const timerId = setInterval(() => {
          setTimeRemaining((prev) => {
            if (prev <= 1) {
              clearInterval(timerId);
              setOtp(null);
              setIsDialogOpen(false);
              setError("OTP has expired. Please request a new OTP.");
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
        setTimerId(timerId);
      } else {
        showSideAlert(response.data.Message || "Failed to send OTP", {
          type: "error",
        });
      }
    } catch (error) {
      console.error(error);
      showSideAlert("Error sending OTP.", { type: "error" });
    }
  };

  const [isOtpVerified1, setIsOtpVerified1] = useState(false);

  const handleVerifyOtp = async () => {
    if (!formdata.otp) {
      showSideAlert("Please enter the OTP", "info");
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/verifyOtp`,
        {
          Customer_Mobileno: formdata.Customer_Mobileno,
          otp: formdata.otp,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("Response data:", response.data);

      if (response.data.Status) {
        showSideAlert(response.data.Message, { type: "success" });
        setIsOtpVerified1(true);
        setIsDialogOpen(false);
      } else {
        showSideAlert(response.data.Message || "Failed to verify OTP", {
          type: "error",
        });
      }
    } catch (error) {
      console.error(error);
      showSideAlert("Error verifying OTP.", { type: "error" });
    }
  };

  const submitbtn = async (e) => {
    console.log(formdata, "print");

    const branches = Array.isArray(user?.branch)
      ? user.branch
      : typeof user?.branch === "string"
      ? user.branch.split(",")
      : []; // fallback if undefined or null

    if (branches.length > 1) {
      showSideAlert("More than one branch selected", "info");
      return;
    }

    e.preventDefault();
    try {
      console.log("Checking OTP before submitting gatepass");
      if (user?.DemoCarOtp == "1") {
        if (!formdata?.otp) {
          showSideAlert("Please enter OTP", "info");
          console.log("OTP is missing from formdata");
          return;
        }
      }

      // Now, proceed with other checks
      if (user?.EMPCODE == "0") {
        showSideAlert("Please Enter Employee Code", "info");
        console.log("Employee code is missing");
        return;
      }
      if (!formdata.gatepass) {
        showSideAlert("Please select Gatepass Type", "info");
        console.log("Gatepass type is not selected");
        return;
      }
      if (formdata.Branch == user?.branch) {
        showSideAlert(
          "Please select a Different Branch From the Login Branch",
          "info"
        );
        console.log("User selected the same branch as login branch");
        return;
      }
      if (!formdata.CustomerName) {
        showSideAlert("Please select Customer Name", "info");
        console.log("Customer name is missing");
        return;
      }

      if (!formdata.Customer_Mobileno) {
        showSideAlert("Please select Customer MobilNo.", "info");
        console.log("Customer mobile number is missing");
        return;
      }

      const isValidMobile = validateMobile(formdata.Customer_Mobileno);
      if (!isValidMobile) {
        showSideAlert("Invalid Mobile Number", "info");
        console.log("Invalid mobile number");
        return;
      }

      if (!formdata.DriverName || formdata.DriverName.trim() === "") {
        showSideAlert("Please enter Employee Name", "info");
        return;
      }

      const driverNames = formdata.DriverName.split(",")
        .map((d) => d.trim())
        .filter(Boolean);
      if (driverNames.length > 1) {
        showSideAlert("Please enter Driver Name", "info");
        console.log("Multiple DriverNames entered:", driverNames);
        return;
      }
      if (formdata.gatepass === "4") {
        const hasQuantity = formdata.quantity?.trim() !== "";
        const hasAmount = formdata.amount?.trim() !== "";

        if (!hasQuantity && !hasAmount) {
          showSideAlert("Please enter either Quantity or Amount", "info");
          console.log("Both Quantity and Amount are empty");
          return;
        }
      }

      console.log("Proceeding with gatepass submission...");
      console.log(user?.Comp_Code, "comp");
      const sendData = new FormData();

      // Append all form fields
      for (const key in formdata) {
        if (formdata[key] !== undefined && formdata[key] !== null) {
          sendData.append(key, formdata[key]);
        }
      }

      // Append image separately if needed
      if (dates.Image) {
        sendData.append("uploadDoc", dates.Image);
      }
      console.log(dates.Image, "shivam");
      console.log("FormData contents:");
      for (let [key, value] of sendData.entries()) {
        console.log(`${key}:`, value);
      }
      console.log(sendData, "ddd");
      setIsClicked(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/Demogatepassadd`,
        sendData,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (result.data.status === false) {
        toast(
          "Empcode not found in approval matrix. Define your Approvers first",
          { type: "error" }
        );
        console.log("Empcode not found in approval matrix");
      }

      console.log("Gatepass result status:", result.data.status); // Debug log
      console.log("API response:", result.data); // Log the entire API response to inspect its structure

      console.log(result.data, "fff");
      console.log(result.data.Status, "jjj");

      if (result.data && result.data.Status == true) {
        // Display the success alert
        console.log("Gatepass submitted successfully");
        await Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Your request is submitted successfully.",
        });

        // Redirect after the modal is closed
        window.history.back(); // Go back to the previous page
        // OR if you need to go to another page, you can use window.location.href
        // window.location.href = "/desiredPath";

        setFormdata({});
        setIsClicked(false);
        await employeeview();
      }
    } catch (error) {
      setIsClicked(false);
      console.error("Error during gatepass submission:", error);
      toast(`${error?.response?.data?.Message}`, { type: "error" });
    }
  };
  useEffect(() => {
    if (isOtpVerified) {
      submitbtn(); // Call submitbtn once OTP is verified
    }
  }, [isOtpVerified]);

  const employeeview = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/demogetpassview`,
        {
          empcode: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data?.Result, "result.data?.Result");
      setTabledata(result.data?.Result);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const optionSales = [
    { value: 0, label: "DEMO" },
    { value: 1, label: "PERSONAL" },
    { value: 2, label: "INTERBRANCH" },
    { value: 3, label: "EVENT" },
    { value: 4, label: "PETROL PUMP" },
    { value: 5, label: "REPLACEMENT" },
  ];

  const optionServices = [
    { value: 0, label: "LOANER" },
    { value: 1, label: "PERSONAL" },
    { value: 2, label: "SHUTTLE" },
    { value: 3, label: "EVENT" },
    { value: 4, label: "MOS" },
    { value: 5, label: "SPARE PARTS" },
  ];

  const optionOthers = [
    { value: 0, label: "EMPLOYEE" },
    { value: 1, label: "2 WHEELER" },
  ];

  const DeptOption = [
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
      label: "OTHERS",
    },
  ];

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-4">
        <div className="justify-center p-2">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
              <div className="flex items-center justify-between py-2">
                <Car size={34} />
                <div className="ml-auto flex space-x-2">
                  <Button
                    variant={"update"}
                    onClick={submitbtn}
                    disabled={isClicked}
                  >
                    Apply Gatepass
                  </Button>
                  <Button
                    variant={"print"}
                    onClick={() => window.history.back()}
                  >
                    Back
                  </Button>
                </div>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-3 p-4 rounded-md ">
              <div className="col-span-12 xl:col-span-10 md:col-span-10 ">
                <div>
                  <SmallTitle text={` Apply GatePass`} />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 ">
                <hr className="bg-body-color" />
              </div>

              <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center justify-center ">
                <SelectSearch
                  title="Department Type"
                  options={DeptOption}
                  disabled
                  handleInputChange={Inputchange}
                  name="department_type"
                  selectedValue={formdata.department_type}
                />
              </div>
              <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center justify-center ">
                <SelectSearch
                  title="Select GatePass Type"
                  options={VehType}
                  placeholder="Select GatePass Type"
                  handleInputChange={Inputchange}
                  name="gatepass"
                  selectedValue={formdata.gatepass}
                />
              </div>

              {formdata.gatepass === "2" && (
                <div className="col-span-12 xl:col-span-12 md:col-span-6 items-center justify-center">
                  <SelectSearch
                    redlabel="*"
                    title={"Select Branch"}
                    selectedValue={formdata.Branch}
                    name={"Branch"}
                    options={branch} // Assuming `branch` is an array of branch options
                    handleInputChange={Inputchange}
                  />
                </div>
              )}

              {/* Test Drive Type Dropdown – Only when Gatepass is DEMO (id: "1") */}
              {formdata.gatepass === "0" && (
                <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center justify-center">
                  <SelectSearch
                    title="Test Drive Type"
                    name="test_drive_type"
                    options={[
                      { label: "SHOWROOM TEST DRIVE", value: "SHOWROOM" },
                      { label: "HOME TEST DRIVE", value: "HOME" },
                    ]}
                    handleInputChange={Inputchange}
                    selectedValue={formdata.test_drive_type}
                  />
                </div>
              )}

              {/* Location Input – Only when Test Drive Type is HOME */}
              {formdata.gatepass === "0" &&
                formdata.test_drive_type === "HOME" && (
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center justify-center">
                    <Ainput
                      title="Location"
                      type="text"
                      handleInputChange={Inputchange}
                      name="test_drive_location"
                      value={formdata.test_drive_location}
                    />
                  </div>
                )}
              {formdata.gatepass === "4" && (
                <>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center justify-center">
                    <Ainput
                      title="FuelQuantity"
                      type="number"
                      handleInputChange={Inputchange}
                      name="quantity"
                      value={formdata.quantity}
                    />
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center justify-center">
                    <Ainput
                      title="Fuel Amount"
                      type="number"
                      handleInputChange={Inputchange}
                      name="amount"
                      value={formdata.amount}
                    />
                  </div>
                </>
              )}

              {formdata.gatepass === "5" && (
                <>
                  <div className="col-span-12 xl:col-span-12 md:col-span-6 items-center justify-center">
                    <Ainput
                      title="Location"
                      type="text"
                      handleInputChange={Inputchange}
                      name="test_drive_location"
                      value={formdata.test_drive_location}
                    />
                  </div>
                </>
              )}
              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Customer Name"
                  type="text"
                  handleInputChange={handleInputChange}
                  name="CustomerName"
                  value={formdata.CustomerName}
                />
              </div>

              <div className="col-span-12 flex items-center space-x-4">
                <div className="w-full">
                  <Ainput
                    title="Customer Mob. No."
                    type="number"
                    handleInputChange={handleInputChange1}
                    name="Customer_Mobileno"
                    value={formdata.Customer_Mobileno}
                    errorMessage={
                      errors.Customer_Mobileno ? "Invalid Number" : ""
                    }
                    readOnly={isOtpVerified1}
                  />
                </div>
                {user?.DemoCarOtp == "1" && (
                  <Button
                    variant="update"
                    onClick={handleSendOtp}
                    className="mt-6"
                    disabled={isOtpVerified1}
                  >
                    Send OTP
                  </Button>
                )}
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center">
                <Fselect
                  name="DriverName"
                  option={Driver}
                  handleInputChange={Inputchange}
                  title={"Driver Name"}
                  initialValue={formdata.DriverName}
                />
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Vehicle Model Name"
                  type="text"
                  handleInputChange={Inputchange}
                  name="ModelName"
                  value={formdata.ModelName}
                  readOnly="true"
                />
              </div>

              <div className="col-span-12 xl:col-span-5 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Veh. Reg. No."
                  type="text"
                  handleInputChange={Inputchange}
                  readOnly="true"
                  name="veh_regno"
                  value={formdata?.veh_regno}
                />
              </div>

              <div className="col-span-12 xl:col-span-4 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Last Km."
                  type="number"
                  readOnly="true"
                  handleInputChange={Inputchange}
                  name="km_driven"
                  value={formdata?.km_driven}
                />
              </div>

              <div className="col-span-12 xl:col-span-3 md:col-span-6  ">
                <Ainput
                  title="Out Time"
                  type="time"
                  handleInputChange={Inputchange}
                  name="OutTime"
                  value={formdata.OutTime}
                />
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Remark"
                  type="text"
                  handleInputChange={Inputchange}
                  name="Remark"
                  value={formdata.Remark}
                />
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Enquiry No"
                  type="text"
                  handleInputChange={Inputchange}
                  name="Enquiry_No"
                  value={formdata.Enquiry_No}
                />
              </div>

              {formdata.gatepass === "5" && (
                <>
                  <div className="col-span-12 xl:col-span-12 md:col-span-6 items-center justify-center">
                    {DocTableData?.sort(
                      (a, b) => Number(b.Misc_Dtl1) - Number(a.Misc_Dtl1)
                    ) // "1" (required) first
                      .map((doc, index) => (
                        <React.Fragment key={index}>
                          <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-1">
                            <label className="block text-sm font-medium text-gray-700 ">
                              {doc.misc_name} {doc.Misc_Dtl1 === "1"}
                            </label>
                            <input
                              type="file"
                              name={`uploadDoc_${index}`}
                              onChange={(event) => handleFileChange(event)}
                              required={doc.Misc_Dtl1 === "1"}
                              className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors
                     file:border-0 file:bg-transparent file:text-sm file:font-medium
                     placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1
                     focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50
                     dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            />
                          </div>

                          {/* <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-5">
        <Button
          variant="outline"
          // onClick={() => updatedataimage(doc.misc_code)}
          className="mx-auto text-xs w-full"
        >
          Upload {doc.misc_name}
        </Button>
      </div> */}
                        </React.Fragment>
                      ))}
                  </div>
                </>
              )}

              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Dialog
                  open={isDialogOpen}
                  onOpenChange={(val) => {
                    // Only allow closing the dialog manually after OTP is verified
                    if (isOtpVerified1) {
                      setIsDialogOpen(val);
                    }
                  }}
                >
                  <DialogContent
                    className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-auto overflow-y-scroll"
                    onInteractOutside={(e) => {
                      if (!isOtpVerified1) e.preventDefault();
                    }}
                    onEscapeKeyDown={(e) => {
                      if (!isOtpVerified1) e.preventDefault();
                    }}
                  >
                    <DialogHeader>
                      <DialogTitle className="mt-2 ml-3 flex">
                        <DialogTitle>Please Fill the OTP</DialogTitle>
                      </DialogTitle>
                      <hr className="bg-body-color mx-2" />
                      <DialogDescription>
                        <div className="grid grid-cols-12 gap-2 p-4">
                          <div className="flex col-span-12 justify-between">
                            <div className="col-span-12 text-exit">{Error}</div>
                            <div className="col-span-12 text-lg text-exit">
                              {Math.floor(timeRemaining / 60)}:
                              {("0" + (timeRemaining % 60)).slice(-2)}
                            </div>
                          </div>

                          <div className="lg:col-span-6 md:col-span-6 col-span-12">
                            <Ainput
                              title="OTP"
                              type="number"
                              name="otp"
                              value={formdata?.otp}
                              handleInputChange={handleInputChange1}
                            />
                          </div>
                          <div className="lg:col-span-6 md:col-span-6 col-span-12">
                            <Button
                              className="lg:mt-6 md:mt-6 mt-2"
                              variant="update"
                              onClick={handleVerifyOtp}
                            >
                              Submit
                            </Button>
                            {/* Uncomment and handle resend OTP functionality if needed */}
                            {/* <Button className="lg:mt-6 md:mt-6 mt-2 ml-4" variant="save">Resend OTP</Button> */}
                          </div>
                        </div>
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="col-span-12 xl:col-span-8">
        <div className="justify-center p-2 ">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex items-center justify-start py-1">
                <Car size={34} className="" title="Payroll" />
                <MediumTitle text="GatePass Listing" />
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12">
                <div className="py-4"></div>

                <DataTable
                  columns={columns}
                  data={tabledata}
                  onRowDoubleClick={handleTableClick}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                />
              </div>
              <div className="py-6"></div>
            </CardContent>
          </Card>
        </div>
        <HashloaderComponent isLoading={isClicked} />
      </div>
    </main>
  );
};

export default Gatepass;
