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
import Acheckbox from "@/components/atoms/Checkbox";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

export default function Shiftmaster() {
  const columns1 = [
    { Header: "SRNO", accessor: "Misc_Code" },
    { Header: "Shift Name", accessor: "Misc_Name" },
    { Header: "Shift In Time", accessor: "Misc_Add1" },
    { Header: "Shift Out Time", accessor: "Misc_Add2" },
  ];

  const user = useCurrentUser();
  const [table1, setTable1] = useState([]);
  const [saveDisabled, setSaveDisabled] = useState(false);
  const [UpDateDisabled, setUpDateDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [formData1, setFormData1] = useState({
    Misc_Name: "",
    Misc_Add1: "",
    Misc_Add2: "",
    UTD: "",
    Created_By: user?.name,
    Loc_Code: user?.branch,
  });

  useEffect(() => {
    fetchtabledata1();
  }, []);

  const fetchtabledata1 = async () => {
    setIsLoading(true);
    const data = {
      Misc_Type: 90,
    };
    const responce = await FindMaster(data, user);
    console.log(responce, "rrrrrr");
    setTable1(responce.data.MiscMst);
    setIsLoading(false);
    return;
  };

  const handlesave1 = async () => {
    if (formData1.Misc_Name == null || formData1.Misc_Name == "") {
      Swal.fire({
        icon: "warning",
        title: "Please Ensure",
        text: "Name cannot be Empty",
      });
    } else {
      const formatTime = (timeString: any) => {
        if (!timeString) return "";
        const [hours, minutes] = timeString.split(":");
        const formattedHours = hours ? hours.padStart(2, "0") : "00";
        const formattedMinutes = minutes ? minutes.padStart(2, "0") : "00";
        return `${formattedHours}.${formattedMinutes}`;
      };

      const BodyData = {
        Created_by: user?.name,
        MiscMst: {
          Misc_Name: formData1.Misc_Name,
          Misc_Add1: formatTime(formData1.Misc_Add1),
          Misc_Add2: formatTime(formData1.Misc_Add2),
          Misc_Type: 90,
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

        await fetchtabledata1();
        setFormData1({
          Misc_Name: "",
          Misc_Add1: "",
          Misc_Add2: "",
          UTD: "",
          Created_By: user?.name,
          Loc_Code: user?.branch,
        });
      }
    }
  };

  const handleupdate1 = async () => {
    setIsLoading(true);
    const formatTime = (timeString: any) => {
      if (!timeString) return "";
      const [hours, minutes] = timeString.split(":");
      const formattedHours = hours ? hours.padStart(2, "0") : "00";
      const formattedMinutes = minutes ? minutes.padStart(2, "0") : "00";
      return `${formattedHours}.${formattedMinutes}`;
    };

    const formattedFormData1 = {
      ...formData1,
      Misc_Add1: formatTime(formData1.Misc_Add1),
      Misc_Add2: formatTime(formData1.Misc_Add2),
    };

    const BodyData = {
      Created_by: user?.name,
      MiscMst: formattedFormData1,
    };

    let response;
    try {
      response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/master/updateMaster/${formData1?.UTD}`,
        BodyData,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response?.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Master updated successfully.",
        });
        setSaveDisabled(false);
        setUpDateDisabled(true);
        await fetchtabledata1();
        setFormData1({
          Misc_Name: "",
          Misc_Add1: "",
          Misc_Add2: "",
          UTD: "",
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
          "There is something wrong, please check the data",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange1 = (name: any, value: any) => {
    setFormData1((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleRowDoubleClick1 = (rowData: any) => {
    console.log(rowData, "rowDatarrrrr");
    const formatTime = (timeString: any) => {
      if (!timeString) return "";
      const [hours, minutes] = timeString.split(".");
      const formattedHours = hours ? hours.padStart(2, "0") : "00";
      const formattedMinutes = minutes ? minutes.padStart(2, "0") : "00";
      return `${formattedHours}:${formattedMinutes}`;
    };
    const updatedRowData = {
      ...rowData,
      Misc_Add1: formatTime(rowData.Misc_Add1),
      Misc_Add2: formatTime(rowData.Misc_Add2),
    };

    setFormData1(updatedRowData);
    setSaveDisabled(true);
    setUpDateDisabled(false);
  };

  return (
    <div className="p-1">
      <div className=" w-full mt-2 p-1 ">
        <div className="grid grid-cols-1 md:grid-cols-12 mt-2 gap-3">
          <div className="col-span-1 md:col-span-6 shadow-signUp  rounded-b  dark:bg-primary dark:bg-opacity-10">
            <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                  <div className="flex">
                    <FaUsers size={34} className="mt-1" title="Payroll" />
                    <MediumTitle text="Shift Master" />
                  </div>
                </div>
                <div>
                  <Button
                    className="mr-1"
                    variant={"save"}
                    onClick={handlesave1}
                    disabled={saveDisabled}
                  >
                    Save
                  </Button>
                  <Button
                    className="mr-1"
                    variant={"update"}
                    onClick={handleupdate1}
                    disabled={UpDateDisabled}
                  >
                    Update
                  </Button>
                  <Button
                    className="mr-1"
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
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 h-[200px]  ">
              <div className="col-span-12 md:col-span-12">
                <Ainput
                  title={"Shift Name"}
                  type={"text"}
                  handleInputChange={handleInputChange1}
                  name={"Misc_Name"}
                  value={formData1?.Misc_Name}
                />
              </div>

              <div className="col-span-12 md:col-span-4">
                <Ainput
                  title={"Shift In Time"}
                  type={"time"}
                  handleInputChange={handleInputChange1}
                  name={"Misc_Add1"}
                  value={formData1?.Misc_Add1}
                />
              </div>

              <div className="col-span-12 md:col-span-4">
                <Ainput
                  title={"Shift Out Time"}
                  type={"time"}
                  handleInputChange={handleInputChange1}
                  name={"Misc_Add2"}
                  value={formData1?.Misc_Add2}
                />
              </div>

              <div className="col-span-12 md:col-span-4 flex md:mt-7">
                <Acheckbox
                  handleInputChange={handleInputChange1}
                  label={"Tick If Night Shift"}
                  name={""}
                  value={""}
                  disabled
                />
              </div>
            </div>
          </div>
          <div className="col-span-1 md:col-span-6 shadow-signUp  rounded-lg  dark:bg-primary dark:bg-opacity-10  pb-3">
            <div className="w-full text-center  ">
              <DataTable
                columns={columns1}
                data={table1}
                onRowDoubleClick={handleRowDoubleClick1}
                height={"230px"}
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
