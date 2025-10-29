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

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
    showConfirmButton: false,
    timer: 2000,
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

const option = [
  {
    value: 1,
    label: "OFFICIAL",
  },
  {
    value: 0,
    label: "PERSONAL",
  },
];
const option1 = [
  {
    value: 1,
    label: "YES",
  },
  {
    value: 0,
    label: "NO",
  },
];

const columns = [
  { Header: "Emp. Name", accessor: "EMP_NAME", width: 10, align: "center" },
  {
    Header: "GatePass Type",
    accessor: "GP_TYPE",
    width: 10,
    align: "center",
    Cell: ({ value }) => {
      let gpTypeText = "";
      if (value === 0) {
        gpTypeText = "Personal";
      } else if (value === 1) {
        gpTypeText = "Official";
      }
      return <span>{gpTypeText}</span>;
    },
  },
  {
    Header: "Return Status",
    accessor: "RETURN_STAT",
    width: 10,
    align: "center",
  },
  {
    Header: "Out Time",
    accessor: "OUT_TIME",
    width: 10,
    align: "center",
    Cell: ({ value }) => {
      const date = new Date(value);
      const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
      return <span>{formattedTime}</span>;
    },
  },
  {
    Header: "Return Time",
    accessor: "IN_TIME",
    width: 10,
    align: "center",
    Cell: ({ value }) => {
      const date = new Date(value);
      const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
      return <span>{formattedTime}</span>;
    },
  },
  {
    Header: "Reason",
    accessor: "REASON",
    width: 10,
    align: "center",
  },
  {
    Header: "Status",
    accessor: "FINAL_STAT",
    width: 10,
    align: "center",
    Cell: ({ value }) => {
      let statusText = "";
      if (value === null) {
        statusText = "Pending";
      } else if (value === "N") {
        statusText = "Reject";
      } else if (value === "Y") {
        statusText = "Approve";
      }
      return <span>{statusText}</span>;
    },
  },
];

const handleTableClick = (row) => {};

const Gatepass = () => {
  const user = useCurrentUser();

  const [formdata, setFormdata] = useState({
    OutTime: new Date()
      .toLocaleTimeString("en-US", { hour12: false })
      .slice(0, 5),

    InTime: new Date()
      .toLocaleTimeString("en-US", { hour12: false })
      .slice(0, 5),
  });
  const [tabledata, setTabledata] = useState([]);
  useEffect(() => {
    employeeview();
  }, []);

  const Inputchange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const Selectchange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submitbtn = async () => {
    try {

      if (!formdata?.gatepass) {
        showSideAlert("Please Select a Gatpass Type", "warning");
        return;
      }
      if (!formdata?.Return) {
        showSideAlert("Please Select a Return Type", "warning");
        return;
      }
      if (!formdata?.OutTime) {
        showSideAlert("Please Select a OutTime ", "warning");
        return;
      }
      if (!formdata?.InTime) {
        showSideAlert("Please Select a InTime", "warning");
        return;
      }
      if (!formdata?.Reason) {
        showSideAlert("Please Enter a Reason  ", "warning");
        return;
      }



      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/applyGatePass`,
        {
          params: {
            GP_TYPE: formdata.gatepass,
            RETURN_STAT: formdata.Return,
            OUT_TIME: formdata.OutTime,
            IN_TIME: formdata.InTime,
            REASON: formdata.Reason,
            EMPCODE: user?.EMPCODE,
            EMP_NAME: user?.name,
          },
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(formdata, "formdata")
      if ((result.data.status = true)) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Your request is submited successfully.",
        });
        setFormdata({
          gatepass: null,
          Return: null,
          Reason: null,
          OutTime: new Date()
            .toLocaleTimeString("en-US", { hour12: false })
            .slice(0, 5),

          InTime: new Date()
            .toLocaleTimeString("en-US", { hour12: false })
            .slice(0, 5),
        })

        await employeeview();
      }
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };


  const employeeview = async () => {
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/getGatePassInfoSelf`,
        {
          params: {
            Comp_Code: "omll",
            EMPCODE: user?.EMPCODE,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTabledata(result.data.Result);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-4">
        <div className="justify-center p-4">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex items-center justify-between py-2 ">
                <FaUsers size={34} className="" title="Payroll" />
                <Button variant={"update"} onClick={submitbtn}>
                Apply Gatepass{" "}
                </Button>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2">
              <div className="col-span-12 xl:col-span-10 md:col-span-10 md:gap-2">
                <div className="p-1">
                  <SmallTitle text={` Apply GatePass`} />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 my-2">
                <hr className="bg-body-color" />
              </div>

              <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1"></div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 items-center justify-center my-2">
                <div className="p-1">
                  <SelectSearch
                    title="Select GatePass Type"
                    options={option}
                    handleInputChange={Selectchange}
                    name="gatepass"
                    selectedValue={formdata.gatepass}
                    redlabel="*"
                  />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 items-center justify-center my-2">
                <div className="p-1">
                  <Ainput
                    title="Reason"
                    type="text"
                    handleInputChange={Inputchange}
                    name="Reason"
                    value={formdata.Reason}
                    redlabel="*"
                  />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 items-center justify-center my-2">
                <div className="p-1">
                  <SelectSearch
                    title="Return Type"
                    options={option1}
                    placeholder="Will you returning back?"
                    name="Return"
                    selectedValue={formdata.Return}
                    handleInputChange={Selectchange}
                    redlabel="*"
                  />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 my-2">
                <div className="p-1">
                  <Ainput
                    title="Out Time"
                    type="time"
                    handleInputChange={Inputchange}
                    name="OutTime"
                    value={formdata.OutTime}
                    redlabel="*"
                  />
                </div>
              </div>
              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 my-2">
                <div className="p-1">
                  <Ainput
                    title="In Time"
                    type="time"
                    handleInputChange={Inputchange}
                    name="InTime"
                    value={formdata.InTime}
                    redlabel="*"
                  />
                </div>
              </div>
              <div className="py-14"></div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="col-span-12 xl:col-span-8">
        <div className="justify-center p-4 ">
          <Card className={cn("w-full")}>
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex">
                  <FaUsers size={34} className="mt-1" title="Payroll" />
                  <MediumTitle text="GatePass Listing" />
                </div>
                <div className="flex justify-between gap-x-2">
                  <Button variant={"print"} onClick={() => window.history.back()}>
                    Back
                  </Button>

                </div>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12">
                <DataTable
                  columns={columns}
                  data={tabledata}
                  onRowDoubleClick={handleTableClick}
                  filterPosition="FilterData"
                            numericFilterColumns={[]}
                />
                <div className="py-10"></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default Gatepass;
