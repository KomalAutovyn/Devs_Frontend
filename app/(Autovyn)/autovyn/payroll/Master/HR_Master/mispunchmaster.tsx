"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import SelectSearch from "@/components/atoms/Select";
import { AddMaster1, AddMaster, FindMaster, UpdateMaster } from "@/action/masters";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

export default function MisPunch() {
  const columns = [
    { Header: "SrNo", accessor: "Misc_Code" },
    { Header: "Mispunch Reason", accessor: "Misc_Name" },
    { Header: "Status", accessor: "Misc_Abbr" },
    { Header: "Present Value", accessor: "Misc_Dtl1" },
    { Header: "Absent Value", accessor: "Misc_Dtl2" },
    { Header: "Leave Value", accessor: "Misc_Dtl3" },
    // { Header: "In Time", accessor: "Misc_Num1", },
    // { Header: "Out Time", accessor: "MISC_NUM2", },
  ];

  const user = useCurrentUser();

  const [table, setTable] = useState([]);

  const PresentValue = [
    { label: "Actual", value: "Actual" },
    { label: "0", value: "0" },
    { label: ".25", value: ".25" },
    { label: ".50", value: ".50" },
    { label: ".65", value: ".65" },
    { label: ".75", value: ".75" },
    { label: "-1", value: "-1" },
  ];
  const AbsentValue = [
    { label: "Actual", value: "Actual" },
    { label: "0", value: "0" },
    { label: ".25", value: ".25" },
    { label: ".50", value: ".50" },
    { label: ".65", value: ".65" },
    { label: ".75", value: ".75" },
    { label: "-1", value: "-1" },
    { label: "2", value: "2" },
  ];
  const LeaveValue = [
    { label: "0", value: "0" },
    { label: "1", value: "1" },
    { label: ".5", value: ".5" },
    { label: ".25", value: ".25" },
  ];
  const InTime = [
    { label: "Actual", value: 0 },
    { label: "Shift Time", value: 1 },
    { label: "Not Required", value: 2 },
  ];

  const [saveDisabled, setSaveDisabled] = useState(false);
  const [UpDateDisabled, setUpDateDisabled] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    Misc_Name: "",
    Misc_Abbr: "",
    Misc_Dtl1: "",
    Misc_Dtl3: "",
    Misc_Dtl2: "",
    Misc_Num1: "",
    MISC_NUM2: "",
    Misc_Mob: "",
    UTD: "",
    Exp_Date: "",
    CC_Group: "",
    CC_Ledg: "",
    Created_By: user?.name,
    Loc_Code: user?.branch,
  });

  useEffect(() => {
    fetchtabledata();
  }, []);

  const fetchtabledata = async () => {
    setIsLoading(true);
    const data = {
      Misc_Type: 92,
    };
    const responce = await FindMaster(data, user);
    console.log(responce, "rrrrrr");
    setTable(responce.data.MiscMst);
    setIsLoading(false);
    return;
  };

  const handlesave = async () => {
    console.log(formData, "hjhjdgfdjg");

    if (formData.Misc_Name == null || formData.Misc_Name == "") {
      Swal.fire({
        icon: "warning",
        title: "Please Ensure",
        text: "Name can not be Empty ",
      });
    } else {
      const BodyData = {
        Created_by: user?.name,
        MiscMst: {
          Misc_Name: formData.Misc_Name,
          Misc_Abbr: formData.Misc_Abbr,
          Misc_Dtl1: formData.Misc_Dtl1,
          Misc_Dtl2: formData.Misc_Dtl2,
          Misc_Dtl3: formData.Misc_Dtl3,
          Misc_Num1: formData.Misc_Num1,
          MISC_NUM2: formData.MISC_NUM2,
          Misc_Mob: formData.Misc_Mob,
          Exp_Date: formData.Exp_Date,
          CC_Group: formData.CC_Group,
          CC_Ledg: formData.CC_Ledg,
          Misc_Type: 92,
          Loc_Code: user?.branch,
        },
      };
      console.log(BodyData, "BodyData");
      setIsLoading(true);
      const response = await AddMaster1(BodyData, user);
      setIsLoading(false);
      if (response == 200) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Master saved successfully.",
        });

        await fetchtabledata();
        setFormData({
          Misc_Name: "",
          Misc_Abbr: "",
          Misc_Dtl1: "",
          Misc_Dtl3: "",
          Misc_Dtl2: "",
          Misc_Num1: "",
          MISC_NUM2: "",
          Misc_Mob: "",
          UTD: "",
          Exp_Date: "",
          CC_Group: "",
          CC_Ledg: "",
          Created_By: user?.name,
          Loc_Code: user?.branch,
        });
      }
    }
  };

  const handleupdate = async () => {
    setIsLoading(true);

    const BodyData = {
      Created_by: user?.name,
      MiscMst: formData,
    };

    let response;
    try {
      response = await axios.post(
        ` ${process.env.NEXT_PUBLIC_URL}/master/updateMaster/${formData?.UTD}`,
        BodyData,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response?.status == 200) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Master update successfully.",
        });
        setSaveDisabled(false);
        setUpDateDisabled(true);
        await fetchtabledata();
        setFormData({
          Misc_Name: "",
          Misc_Abbr: "",
          Misc_Dtl1: "",
          Misc_Dtl3: "",
          Misc_Dtl2: "",
          Misc_Num1: "",
          MISC_NUM2: "",
          Misc_Mob: "",
          UTD: "",
          Exp_Date: "",
          CC_Group: "",
          CC_Ledg: "",
          Created_By: user?.name,
          Loc_Code: user?.branch,
        });
      }
    } catch (e) {
      Swal.fire({
        icon: "warning",
        title: "Wait!",
        text:
          e?.response?.data?.message ||
          "There is something Wrong please check data",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleRowDoubleClick = (rowData: any) => {
    console.log(rowData, "rowData");

    // Format the Exp_Date (assuming Exp_Date is a valid date string)
    const formattedExpDate = new Date(rowData.Exp_Date)
      .toISOString()
      .split("T")[0]; // Convert to 'YYYY-MM-DD'

    // Now set the formatted date along with other form data
    setFormData({
      ...rowData,
      Exp_Date: formattedExpDate, // Set the formatted date in the form data
    });

    // Disable save and enable update buttons
    setSaveDisabled(true);
    setUpDateDisabled(false);
  };

  return (
    <div className="p-1 md:mt-10">
      <div className=" w-full p-1  ">
        <div className="grid grid-cols-1 md:grid-cols-12  gap-3">
          <div className="col-span-1 md:col-span-6 shadow-signUp  rounded-b  dark:bg-primary dark:bg-opacity-10">
            <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                  <div className="flex">
                    <FaUsers size={34} className="mt-1" title="Payroll" />
                    <MediumTitle text="Mispunch Reason" />
                  </div>
                </div>
                <div>
                  <Button
                    className="mr-1"
                    variant={"save"}
                    onClick={handlesave}
                    disabled={saveDisabled}
                  >
                    Save
                  </Button>
                  <Button
                    className="mr-1"
                    variant={"update"}
                    onClick={handleupdate}
                    disabled={UpDateDisabled}
                  >
                    Update
                  </Button>
                  <Button
                    className="mr-1"
                    variant={"print"}
                    onClick={() => {
                      history.back()
                    }}
                    
                  >
                    Back
                  </Button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3  ">
              <div className="col-span-12 md:col-span-12">
                <Ainput
                  title={"Mispunch Reason"}
                  type={"text"}
                  handleInputChange={handleInputChange}
                  name={"Misc_Name"}
                  value={formData?.Misc_Name}
                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Ainput
                  title={"Status"}
                  type="text"
                  handleInputChange={handleInputChange}
                  name={"Misc_Abbr"}
                  value={formData?.Misc_Abbr}
                />
              </div>

              <div className="col-span-12 md:col-span-4">
                <SelectSearch
                  title={"Present Value"}
                  handleInputChange={handleInputChange}
                  name={"Misc_Dtl1"}
                  options={PresentValue}
                  selectedValue={formData.Misc_Dtl1}
                />
              </div>

              <div className="col-span-12 md:col-span-4">
                <SelectSearch
                  title={"Leave Value"}
                  handleInputChange={handleInputChange}
                  name={"Misc_Dtl3"}
                  options={LeaveValue}
                  selectedValue={formData.Misc_Dtl3}
                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <SelectSearch
                  title={"Absent Value"}
                  handleInputChange={handleInputChange}
                  name={"Misc_Dtl2"}
                  options={AbsentValue}
                  selectedValue={formData.Misc_Dtl2}
                />
              </div>

              <div className="col-span-12 md:col-span-4">
                <SelectSearch
                  title={"In Time"}
                  handleInputChange={handleInputChange}
                  name={"Misc_Num1"}
                  options={InTime}
                  selectedValue={formData.Misc_Num1?.toString()}
                />
              </div>

              <div className="col-span-12 md:col-span-4">
                <SelectSearch
                  title={"Out Time"}
                  handleInputChange={handleInputChange}
                  name={"MISC_NUM2"}
                  options={InTime}
                  selectedValue={formData?.MISC_NUM2}
                  disabled
                />
              </div>

              <div className="col-span-12 md:col-span-6">
                <Ainput
                  title={"Minimum Bal Req."}
                  type={"text"}
                  handleInputChange={handleInputChange}
                  name={"Misc_Mob"}
                  value={formData?.Misc_Mob}
                />
              </div>

              <div className="col-span-12 md:col-span-6">
                <Ainput
                  title={"A/c Expiry Date"}
                  type={"date"}
                  handleInputChange={handleInputChange}
                  name={"Exp_Date"}
                  value={formData?.Exp_Date}
                />
              </div>

              <div className="col-span-12 md:col-span-6">
                <Ainput
                  title={"Days Fornt"}
                  type={"number"}
                  handleInputChange={handleInputChange}
                  name={"CC_Group"}
                  value={formData?.CC_Group}
                />
              </div>

              <div className="col-span-12 md:col-span-6">
                <Ainput
                  title={"Days Back"}
                  type={"number"}
                  handleInputChange={handleInputChange}
                  name={"CC_Ledg"}
                  value={formData?.CC_Ledg}
                />
              </div>
              {/* <div className="col-span-12 mt-6">
                                <hr className="w-full" />
                            </div>
                            <div className="col-span-12 mt-1">
                                <p className="uppercase">Only Applicable for Short Leave Case</p>
                            </div>

                            <div className="col-span-12 md:col-span-6 mt-2">
                                <Ainput
                                    title={"No. of Times Allow In a Month  (No. Of Count)"}
                                    type={"text"}
                                    handleInputChange={handleInputChange}
                                    name={"Allow_Month"}
                                    value={formData?.Allow_Month}
                                />
                            </div>

                            <div className="col-span-12 md:col-span-6 mt-2">
                                <Ainput
                                    title={"Short Leave Relaxation Time  (Minutes)"}
                                    type={"text"}
                                    handleInputChange={handleInputChange}
                                    name={"Rela_Time"}
                                    value={formData?.Rela_Time}
                                />
                            </div> */}
            </div>
          </div>
          <div className="col-span-1 md:col-span-6 shadow-signUp  rounded-lg  dark:bg-primary dark:bg-opacity-10 pb-3">
            <div className="w-full text-center  ">
              <DataTable
                columns={columns}
                data={table}
                onRowDoubleClick={handleRowDoubleClick}
                height={"340px"}
                filterPosition="FilterData"
                numericFilterColumns={[]}
              />
            </div>
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
