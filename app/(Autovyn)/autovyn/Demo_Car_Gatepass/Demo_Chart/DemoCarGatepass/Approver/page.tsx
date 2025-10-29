"use client";
import React, { useEffect, useState } from "react";
import AButton from "@/components/atoms/Buttton";
import SelectSearch from "@/components/atoms/Select";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import DataTable from "./_approvertable";
import MediumTitle from "@/components/atoms/MediumTitle";
import Swal from "sweetalert2";
import Ainput from "@/components/atoms/Input";

function Approver1() {
  const user = useCurrentUser();
  const [form, setForm] = useState({
    status: 0,
    empcode: user?.EMPCODE,
  });

  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [check, setCheck] = useState(true);
  const [remark, setRemark] = useState(null);

  const statusOptions = [
    { value: 0, label: "Pending" },
    { value: 1, label: "Approved" },
    { value: 2, label: "Rejected" },
  ];

  const columns1 = [
   
  ];

  function handleInputChange(name: any, value: any) {
    setForm((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  const handleRemark = (name, value) => {
    setRemark(value);
  };

  const approver = async () => {
    setCheck(true);
    if (form.status != 0) {
      Swal.fire({
        icon: "warning",
        title: "Cannot Approve Entry",
      });
      return;
    }
    if (selectedrowdata.length < 1) {
      Swal.fire({
        icon: "warning",
        title: "Please Select Utd",
      });
      return;
    }
    try {
      const utd = selectedrowdata.map((item) => item.id);
      console.log(utd,'dfgf')
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/demogetpassapprove`,
        {
          params: {
            RPA_Managercode: user?.EMPCODE,
            buttonclicked: 1,
            utd: utd,
            Remark: remark
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if ((result.data.status = true)) {
        Swal.fire({
          icon: "success",
          title: "Successfully Approved",
        });
      }
      setRemark(null)

      // console.log(result);
      setsellectedrowdata([]);
      setCheck(false);
      await showdata();
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
      setsellectedrowdata([]);
      setCheck(false);
      setRemark(null)

    }
  };

  const reject = async () => {
    setCheck(true);
    if (form.status != 0) {
      Swal.fire({
        icon: "warning",
        title: "Cannot Reject Entry",
      });
      return;
    }
    console.log(remark,'remark')
    if(!remark){
      Swal.fire({
        icon: "warning",
        title: "Please Enter the Remark",
      });
      return;
    }

    try {
      const utd = selectedrowdata.map((item) => item.id);
      console.log(utd,'dfgf')
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/demogetpassapprove`,
        {
          params: {
            RPA_Managercode: user?.EMPCODE,
            buttonclicked: 2,
            utd: utd,
            Remark: remark,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if ((result.data.status = true)) {
        Swal.fire({
          icon: "success",
          title: "Successfully Rejected",
        });
      }
      setRemark(null)
      setsellectedrowdata([]);
      setCheck(false);
      await showdata();
    } catch (error) {
      setRemark(null)
      setsellectedrowdata([]);
      setCheck(false);
      await showdata();
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    showdata();
  }, []);

  const showdata = async () => {
    setTabledata([]);

    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/demogetpassapr1`,
        {
          params: {
            empcode: user?.EMPCODE,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTabledata(result.data.Result);
      console.log(result, "result");
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };



  return (
    <div>
      <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
        <div className="flex items-center justify-start  ">
          <FaUsers size={34} className="" title="Payroll" />
          <div className="col-span-12 xl:col-span-10 md:col-span-10 md:gap-2">
            <div className="p-1">
              <MediumTitle text={`APPROVER GRID`} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 md:grid-cols-12 lg:grid-cols-12 gap-3 rounded-xl dark:bg-dark bg-off dark:bg-primary/10 p-3 w-full">
        <div className="w-full col-span-12 md:col-span-6 lg:col-span-3 relative">
          <SelectSearch
            title="Status"
            name="status"
            placeholder="Pending"
            options={statusOptions}
            value={form.status}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="w-full col-span-12 md:col-span-12 lg:col-span-2 p-3 relative mt-2">
          <AButton
            text="Show Data"
            color="save"
            onClick={showdata}
            type="button"
          />
        </div>
      </div>

      <div className="col-span-12">
        <DataTable
          columns={columns1}
          check={check}
          selectValue="utd"
          data={tabledata}
          setsellectedrowdata={setsellectedrowdata}
          height="350px"
          texta="Approve"
          textr="Reject"
          showRejectButton={true}
          handlereject={reject}
          handleapprove={approver}
          handleRemark={handleRemark}
          remark={remark}
        />
      </div>
    </div>
  );
}

export default Approver1;
