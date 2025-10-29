"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import Fselect from "@/components/atoms/Fselect";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState, useMemo } from "react";
import Swal from "sweetalert2";
import SelectSearch from "@/components/atoms/Select";
import { useRouter, useSearchParams } from "next/navigation";
import DataTable from "@/components/Templates/reactTable";
import HashloaderComponent from "@/components/Templates/hashloader";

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

interface PurchaseReq {
  Bill_Date: string | null;
  Req_Date: string | null;
  Time: string | null;
  Veh_Req: string | null;
  To_Branch: string | null;
  Customer_Name: string | null;
  Customer_Mob: string | null;
  Performa_Inv: string | null;
  Remark: string | null;
  Bill_No: string | null;
  Inv_Amt: string | null;
  Driver_Name: string | null;
  Driver_Mob: string | null;
  Mode_Payment: string | null;
  UPIPayment: string | null;
  Amount_Paid: string | null;
  Short_Access: string | null;
  Receipt_Amt: string | null;
  Created_By: string | null;
  Location: string | null;
}

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const Tran_id1 = searchParams.get("Tran_id1");
  const RegistranNo = searchParams.get("kjhvc");
  const UTD = searchParams.get("djf");
  const router = useRouter();
  const [isClicked, setIsClicked] = useState(true);
  if (!RegistranNo && !Tran_id1 && !UTD) {
    router.push("/autovyn/service/PicknDropCollection/InServiceView");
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

  const initialPurchaseReq: PurchaseReq = {
    Bill_Date: null,
    Req_Date: getCurrentDate(),
    Time: new Date().toLocaleTimeString("en-US", { hour12: false }).slice(0, 5),
    Veh_Req: null,
    Customer_Name: null,
    Customer_Mob: null,
    Remark: null,
    To_Branch: null,
    Performa_Inv: null,
    Bill_No: null,
    Inv_Amt: null,
    Driver_Name: null,
    Driver_Mob: null,
    UPIPayment: null,
    Amount_Paid: null,
    Mode_Payment: null,
    Short_Access: null,
    Receipt_Amt: null,
    Created_By: user?.EMPCODE,
    Location: user?.branch,
  };
  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);
  const [branch, setBranch] = useState([]);
  const [Interbranch, setInterbranch] = useState([]);
  const [errors, setErrors] = useState({});
  const [Driver, setDriver] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [UPIPaymentMode, setUPIPaymentMode] = useState([]);
  const [isDisabled, setDisabled] = useState(false);
  const [specificDisabled, setSpecificDisabled] = useState(false);

  const handleInputChange = (name, value) => {
    console.log(name, value, "komalnuwal");
    setFormData((prevData) => {
      const updatedData = { ...prevData, [name]: value };

      // Calculate Short_Access based on Inv_Amt and Amount_Paid
      if (name === "Amount_Paid") {
        const amountPaid = parseFloat(value) || 0;
        const invAmt = parseFloat(prevData.Inv_Amt) || 0;
        updatedData.Short_Access = (invAmt - amountPaid).toFixed(2); // set the difference in Short_Access
      }

      return updatedData;
    });
    let isValid = true;
    if (!value) {
      isValid = true;
    } else if (name === "Cust_Mobile") {
      isValid = validateMobile(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value ? !isValid : true,
    }));
  };

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const columns1 = [
    { Header: "Receipt No", accessor: "TRANS_ID" },
    {
      Header: "Receipt Date",
      accessor: "TRANS_DATE",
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

    { Header: "Amount", accessor: "TAXABLE_VALUE" },
    { Header: "Instrument No", accessor: "TRANS_REF_NUM" },
    {
      Header: "Instrument Date",
      accessor: "TRANS_REF_DATE",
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
    { Header: "Status", accessor: "TRANS_DESCRIPTION" },
  ];

  const api = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "sgsyc");
      setBranch(result.data.branch);
    } catch (err) {
      console.log(err);
    }
    //show branch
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
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setInterbranch(result.data.branch);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    api();
    Drivername();
    AddBranch()
  }, []);

  const PaymentOption = [
    { value: "1", label: "Payment Recieved Yes" },
    { value: "2", label: "Payment Credit by GM" },
    { value: "3", label: "Pick & Drop Driver" },
    { value: "4", label: "Out Without Billing" },
    { value: "5", label: "Payment Recieved Yes But Gatepass Not Generated" },
    { value: "6", label: "InterBranch" },
  ];

  const SaveData = async () => {
    let UTD1;
    try {
      if (UTD) UTD1 = atob(UTD?.toString());
    } catch (error) {
      console.log(error);
    }
    const isValidMobile = validateMobile(formData.Customer_Mob);
    if (!formData.Veh_Req) {
      showSideAlert("Enter Vehicle RegNo.", "info");
      return;
    }
    if (!isValidMobile) {
      showSideAlert("Invalid Customer Mobile Number", "info");
      return;
    }

    if (!formData.Mode_Payment) {
      showSideAlert("Please Fill Payment Status", "info");
      return;
    }

    if (formData?.Mode_Payment !== "4" && formData?.Mode_Payment !== "6" && !formData.Bill_No) {
      if (!formData.Performa_Inv) {
        showSideAlert("Please Fill performa Invoice No", "info");
        return;
      } else {
        if (!formData.Inv_Amt || Number(formData.Inv_Amt) === 0) {
          showSideAlert("Please Enter Valid Invoice Amount", "info");
          return;
        }
      }
    }

    if(formData?.Mode_Payment == "6"){
      if (!formData.To_Branch) {
        showSideAlert("Please Select To Branch", "info");
        return;
      }
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/SavePicknDrop`,
        {
          Formdata: formData,
          UTD: UTD1 ? UTD1 : "",
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: `Data Saved Successfully`,
        text: " ...",
      });
      window.history.back();
      setFormData(initialPurchaseReq);
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "destructive",
      });
      console.log(err);
    }
  };

  const Updatedata = async () => {
    console.log(formData, "formData");
    console.log(formData.UPIPayment?.length, "formData.UPIPayment");
    if (!formData.Amount_Paid) {
      showSideAlert("Please Enter Amount", "info");
      return;
    }
    if (!formData.UPIPayment) {
      showSideAlert("Please Enter Payment Mode", "info");
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/UpdateDataforPicknDrop`,
        {
          Formdata: formData,
          tran_id: Tran_id1,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: `Data Updated Successfully`,
        text: " ...",
      });
      window.history.back();
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  const Drivername = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/modelnamefetch`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setDriver(result.data?.Driver);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const FillDatabyRegNo = async () => {
    try {
      setFormData((prev) => ({
        ...prev,
        Bill_Date: null,
        Time: new Date()
          .toLocaleTimeString("en-US", { hour12: false })
          .slice(0, 5),
        Customer_Name: null,
        Customer_Mob: null,
        Bill_No: null,
        Inv_Amt: null,
      }));
      if (!formData.Veh_Req && !RegistranNo) {
        showSideAlert("Enter Vehicle RegNo.", "info");
        return;
      }
      let UTD1;
      let RegistranNo1;
      try {
        if (UTD) UTD1 = atob(UTD?.toString());
        RegistranNo1 = atob(RegistranNo?.toString());
      } catch (error) {
        console.log(error);
      }

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/FillDatabyRegNo`,
        {
          Veh_Req: formData.Veh_Req ? formData.Veh_Req : RegistranNo1,
          Loc_Code: user?.branch,
          UTD: UTD1,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if (result.data.branch) {
        let formattedBillDate;
        if (result.data.branch.Bill_Date) {
          formattedBillDate = new Date(result.data.branch.Bill_Date)
            .toISOString()
            .split("T")[0];
        }

        setFormData((prev) => ({
          ...prev,
          Bill_Date: formattedBillDate,
          Customer_Name: result.data.branch.Ledger_Name,
          Customer_Mob: result.data.branch.Customer_Mob,
          Bill_No: result.data.branch.Bill_No,
          Inv_Amt: result.data.branch.Inv_Amt,
        }));

        if (result.data.branch.Bill_No) {
          setDisabled(true);
        } else {
          setDisabled(false);
          setSpecificDisabled(true);
        }

        setTabledata(result.data.result);
      } else {
        console.log(formData, "komalnuwal");
        showSideAlert("Data Not Found", "info");
        setTabledata([]);
        setSpecificDisabled(false);
        return;
      }
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);
  const PickDropViewForUpdate = async () => {
    if (!Tran_id1) return;
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/PickDropViewForUpdate`,
        {
          Tran_id: Tran_id1,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "dkddkdk");

      // const formattedBillDate = new Date(result.data.Bill_Date)
      //   .toISOString()
      //   .split("T")[0];
      const formattedTime = new Date(result.data.time)
        .toISOString()
        .substring(11, 16);

      setFormData((prev) => ({
        ...prev,
        Bill_Date: result.data.Bill_Date?.slice(0, 10),
        Time: formattedTime,
        Veh_Req: result.data.Veh_Req,
        Customer_Name: result.data.Customer_Name,
        Customer_Mob: result.data.Customer_Mob,
        Bill_No: result.data.Bill_No,
        Inv_Amt: result.data.Inv_Amt,
        Mode_Payment: result.data.Mode_Payment,
        Performa_Inv: result.data.Performa_Inv,
        Driver_Name: result.data.Driver_Name,
        Driver_Mob: result.data.Driver_Mob,
      }));
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  const PaymentMode = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/PaymentMode`,
        {
          Tran_id: Tran_id1,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "kkkk");
      setUPIPaymentMode(result.data.Branch);
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  const PaymentMode1 = async () => {
    console.log(formData.Driver_Name, "formData.Driver_Name");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/PaymentMode`,
        {
          Driver_Code: formData.Driver_Name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "kkkk");

      setFormData((prev) => ({
        ...prev,
        Driver_Mob: result?.data?.result?.MOBILE_NO,
      }));
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  useEffect(() => {
    PaymentMode1();
  }, [formData.Driver_Name]);

  useEffect(() => {
    PickDropViewForUpdate();
    PaymentMode();
  }, [Tran_id1]);

  const onRowDoubleClick = async (row) => {
    console.log(row, "komalnuwal");
  };

  const totalAmount = useMemo(
    () =>
      tabledata.reduce(
        (acc, row) => acc + (parseFloat(row.TAXABLE_VALUE) || 0),
        0
      ),
    [tabledata]
  );

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      Receipt_Amt: totalAmount,
    }));
  }, [totalAmount]);

  useEffect(() => {
    if (RegistranNo) {
      try {
        const b = atob(RegistranNo);
        console.log(b, "ksindins");
        setFormData((prev) => ({
          ...prev,
          Veh_Req: b,
        }));
        FillDatabyRegNo();
      } catch (e) {
        console.log(e);
      }
    }
  }, [RegistranNo]);
  if (isClicked) return <HashloaderComponent isLoading={isClicked} />;
  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                OUT SERVICE FORM
              </h1>
              <div className="flex  flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  BACK
                </Button>

                {/* <Button variant={"save"}>Apply Purchase Request</Button> */}

                {/* <Button variant={"update"} onClick={Printdata}>
                  Print
                </Button> */}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-2  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Veh_Req}
                type={"text"}
                title="Vehicle Reg No."
                name={"Veh_Req"}
                disabled={Tran_id1}
                className={Tran_id1 ? `font-bold` : `font-normal`}
              />
            </div>
            <div className="col-span-12  lg:col-span-1  md:col-span-6 mt-6">
              <Button
                variant={"save"}
                className="w-full"
                onClick={FillDatabyRegNo}
              >
                Search
              </Button>
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Bill_No}
                type={"text"}
                title="Invoice No."
                name={"Bill_No"}
                disabled={Tran_id1 || isDisabled || specificDisabled}
                className={
                  Tran_id1 || isDisabled || specificDisabled
                    ? `font-bold`
                    : `font-normal`
                }
              />
            </div>
            <div className="col-span-12  lg:col-span-2  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Bill_Date?.slice(0, 10)}
                type={"date"}
                title="Bill Date"
                name={"Bill_Date"}
                disabled={Tran_id1 || isDisabled || specificDisabled}
                className={
                  Tran_id1 || isDisabled || specificDisabled
                    ? `font-bold`
                    : `font-normal`
                }
              />
            </div>
            <div className="col-span-12  lg:col-span-1  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Time}
                type={"time"}
                title="Time"
                name={"Time"}
                disabled
                className={"font-bold"}
                className={
                  Tran_id1 || isDisabled || specificDisabled
                    ? `font-bold`
                    : `font-normal`
                }
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                title="branch"
                options={branch}
                name={"Location"}
                handleInputChange={handleInputChange}
                selectedValue={formData.Location?.toString()}
                isSelectAll={true}
                disabled={Tran_id1 || isDisabled || specificDisabled}
                readOnly={true}
                className={
                  Tran_id1 || isDisabled || specificDisabled
                    ? `font-bold`
                    : `font-normal`
                }
              />
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Performa_Inv}
                type={"text"}
                title="Performa Invoice No"
                name={"Performa_Inv"}
                disabled={Tran_id1 || isDisabled}
                className={Tran_id1 || isDisabled ? `font-bold` : `font-normal`}
              />
            </div>
            <div className="col-span-12  lg:col-span-6  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Customer_Name}
                type={"text"}
                title="Customer Name"
                name={"Customer_Name"}
                disabled={Tran_id1 || isDisabled || specificDisabled}
                className={
                  Tran_id1 || isDisabled || specificDisabled
                    ? `font-bold`
                    : `font-normal`
                }
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Customer_Mob}
                type={"text"}
                title="Customer Mobile No"
                name={"Customer_Mob"}
                disabled={Tran_id1 || isDisabled || specificDisabled}
                className={
                  Tran_id1 || isDisabled || specificDisabled
                    ? `font-bold`
                    : `font-normal`
                }
                errorMessage={errors.Customer_Mob ? "Invalid Number" : ""}
              />
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Inv_Amt}
                type={"text"}
                title="Invoice Amount"
                name={"Inv_Amt"}
                disabled={Tran_id1 || isDisabled}
                className={Tran_id1 || isDisabled ? `font-bold` : `font-normal`}
              />
            </div>

            <div className=" w-full col-span-12">
              <MediumTitle text="PAYMENT DETAIL" />
              <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
                <hr className=" text-body-color m-3" />
              </div>
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                name="Mode_Payment"
                options={PaymentOption}
                handleInputChange={handleInputChange}
                title={"Payement Status"}
                selectedValue={formData.Mode_Payment}
                disabled={Tran_id1}
                className={Tran_id1 ? `font-bold` : `font-normal`}
              />
            </div>
            {formData.Mode_Payment === "2" ? (
              // Show Remark input if Mode_Payment is 2
              <div className="col-span-12 lg:col-span-6 md:col-span-6">
                <Ainput
                  handleInputChange={handleInputChange}
                  value={formData.Remark}
                  type="text"
                  title="Remark"
                  name="Remark"
                />
              </div>
            ) : formData.Mode_Payment === "3" ? (
              // Show Driver Name and Driver MobileNo if Mode_Payment is 3
              <>
                <div className="col-span-12 lg:col-span-3 md:col-span-6">
                  <Fselect
                    name="Driver_Name"
                    option={Driver}
                    handleInputChange={handleInputChange}
                    title={"Driver Name"}
                    initialValue={formData.Driver_Name?.toString()}
                    disabled={Tran_id1}
                    className={Tran_id1 ? "font-bold" : "font-normal"}
                  />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-6">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={formData.Driver_Mob}
                    type="text"
                    title="Driver MobileNo"
                    name="Driver_Mob"
                    errorMessage={errors.Driver_Mob ? "Invalid Number" : ""}
                    disabled={Tran_id1}
                    className={Tran_id1 ? "font-bold" : "font-normal"}
                  />
                </div>
              </>
            ) : formData.Mode_Payment === "6" ? (
              // Show Driver Name and Driver MobileNo if Mode_Payment is 3
              <>
               <div className="col-span-12 lg:col-span-3 md:col-span-6">
                <SelectSearch
                  redlabel="*"
                  title={"To Branch"}
                  selectedValue={formData.To_Branch}
                  name={"To_Branch"}
                  options={Interbranch} // Assuming `branch` is an array of branch options
                  handleInputChange={handleInputChange}
                />
              </div>
              </>
            ) : (
              // Show Amount Paid and Short/Access if Mode_Payment is not 2 or 3
              <>
                <div className="col-span-12 lg:col-span-3 md:col-span-6">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={formData.Amount_Paid}
                    type="text"
                    title="Amount Paid"
                    name="Amount_Paid"
                  />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-6">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={formData.Short_Access}
                    type="text"
                    title="Short/Access"
                    name="Short_Access"
                    disabled
                  />
                </div>
              </>
            )}

            {Tran_id1 && (
              <>
                <div className="col-span-12  lg:col-span-3  md:col-span-6">
                  <SelectSearch
                    name="UPIPayment"
                    options={UPIPaymentMode}
                    handleInputChange={handleInputChange}
                    title={"Payment Mode"}
                    selectedValue={formData.UPIPayment?.toString()}
                  />
                </div>
                <div className="col-span-12  lg:col-span-3  md:col-span-6">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={formData.Amount_Paid}
                    type={"text"}
                    title="Amount Recieved"
                    name={"Amount_Paid"}
                  />
                </div>
                <div className="col-span-12  lg:col-span-3  md:col-span-6">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={formData.Short_Access}
                    type={"text"}
                    title="Short/Access"
                    name={"Short_Access"}
                    disabled
                  />
                </div>
              </>
            )}
          </div>
          <div className="flex justify-center mt-4">
            {!Tran_id1 && UTD && RegistranNo && (
              <>
                {formData.Mode_Payment == "3" ? (
                  <Button
                    variant={"update"}
                    className="px-16 my-2"
                    onClick={SaveData}
                  >
                    Pick
                  </Button>
                ) : (
                  <Button
                    variant={"save"}
                    className="px-16 my-2"
                    onClick={SaveData}
                  >
                    Out
                  </Button>
                )}
              </>
            )}

            {Tran_id1 && (
              <Button
                variant={"update"}
                className="px-16 my-2"
                onClick={Updatedata}
              >
                Update
              </Button>
            )}
          </div>

          <div className=" w-full col-span-12">
            <MediumTitle text="RECEIPT DETAIL" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={onRowDoubleClick}
              />
            </div>
            <div className="flex justify-between p-4 rounded-t bg-white dark:bg-dark ">
              <span className="font-bold">TOTAL AMOUNT:</span>
              <span className="font-bold">{totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;
