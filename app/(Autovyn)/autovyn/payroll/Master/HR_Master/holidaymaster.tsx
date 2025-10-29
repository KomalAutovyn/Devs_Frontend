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
import { AddMaster, FindMaster, UpdateMaster } from "@/action/masters";
import Acheckbox from "@/components/atoms/Checkbox";
import Eselect from "@/components/atoms/Eselect";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

export default function HoliDayMaster() {
  const relCode = [
    { value: "1", label: "HINDU" },
    { value: "2", label: "MUSLIMS" },
    { value: "3", label: "SIKH" },
    { value: "4", label: "CHRISTIAN" },
    { value: "5", label: "JAIN" },
    { value: "6", label: "BUDDHA" },
    { value: "7", label: "PERSIANS" },
  ];

  // Function to get the label by Rel_Code
  // Convert a single or comma-separated string of codes to their corresponding labels
  const getReligionLabel = (codes) => {
    const codeArray = codes.split(","); // Convert comma-separated string to an array
    return codeArray
      .map((code) => {
        const religion = relCode.find((item) => item.value === code.trim());
        return religion ? religion.label : "Unknown";
      })
      .join(", "); // Convert array of labels back to a single string for display
  };

  const getDepartmentLabel = (codes) => {
    const codeArray = codes.split(","); // Convert comma-separated string to an array
    return codeArray
      .map((code) => {
        const department = Department.find(
          (item) => item.value === code.trim()
        );
        return department ? department.label : "Unknown";
      })
      .join(", "); // Convert array of labels back to a single string for display
  };

  const getBranchLabel = (codes) => {
    const codeArray = codes.split(","); // Convert comma-separated string to an array
    return codeArray
      .map((code) => {
        const branch = Branch.find((item) => item.value === code.trim());
        return branch ? branch.label : "Unknown";
      })
      .join(", "); // Convert array of labels back to a single string for display
  };

  const columns2 = [
    {
      Header: "SRNO",
      accessor: "Srno",
      Cell: (row) => row.row.index + 1,
    },
    { Header: "Holiday Description", accessor: "Holiday_Name" },
    { Header: "Holiday Date", accessor: "Rec_Date" },
    {
      Header: "Department",
      accessor: "Dept_Code",
      Cell: ({ value }) => getDepartmentLabel(value),
    },
    {
      Header: "Branch Location",
      accessor: "Loc_Code",
      Cell: ({ value }) => getBranchLabel(value),
    },
    {
      Header: "Religion",
      accessor: "Rel_Code",
      Cell: ({ value }) => getReligionLabel(value), // Format the value to display the label
    },
  ];

  const user = useCurrentUser();
  const [saveDisabled, setSaveDisabled] = useState(false);
  const [UpDateDisabled, setUpDateDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [Branch, setBranch] = useState([]);
  const [Department, setDepartment] = useState([]);

  const [formData2, setFormData2] = useState({
    Holiday_Name: "",
    Holiday_Code: "",
    Rec_Date: "",
    Dept_Code: "",
    Loc_Code: "",
    Rel_Code: "",
    Half_Holiday: "",
  });

  const [table2, setTable2] = useState([]);

  useEffect(() => {
    findmsater();
    HodliDayShow();
  }, []);

  const HodliDayShow = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Master/holidaydata`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "findMasterskkkkk");
      setTable2(response.data.Result);
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const findmsater = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Master/findbranchdivision`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "findMasters");
      setBranch(response.data.data.Location);
      setDepartment(response.data.data.department);
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const HodliDaySave = async () => {
    console.log(formData2, "llll");
    // return;

    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Master/saveholiday`,
        { formData2 },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "HoliDay Master Save successfully.",
      });
      setFormData2({});
      HodliDayShow();
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const HodliDayUpdate = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Master/updateholiday`,
        { formData2 },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "findMasters");
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "HoliDay Master update successfully.",
      });
      HodliDayShow();
      setFormData2({});
      setSaveDisabled(false);
      setUpDateDisabled(true);
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange2 = (name: any, value: any) => {
    setFormData2((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleRowDoubleClick2 = (rowData) => {
    console.log("Row data:", rowData); // Verify data

    // Ensure multi-select fields get arrays
    setFormData2({
      ...rowData,
      Rel_Code: rowData.Rel_Code ? rowData.Rel_Code.split(",") : [],
      Dept_Code: rowData.Dept_Code ? rowData.Dept_Code.split(",") : [],
      Loc_Code: rowData.Loc_Code ? rowData.Loc_Code.split(",") : [],
    });

    // Enable/Disable buttons based on edit mode
    setSaveDisabled(true);
    setUpDateDisabled(false);
  };

  return (
    <div className="p-1 md:mt-10">
      <div className=" w-full mt-2 p-1  ">
        <div className="grid grid-cols-1 md:grid-cols-12 mt-2 gap-3">
          <div className="col-span-1  md:col-span-5 shadow-signUp  rounded-b  dark:bg-primary dark:bg-opacity-10">
            <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                  <div className="flex">
                    <FaUsers size={34} className="mt-1" title="Payroll" />
                    <MediumTitle text="Holiday Master" />
                  </div>
                </div>
                <div>
                  <Button
                    className="mr-1"
                    variant={"save"}
                    onClick={HodliDaySave}
                    disabled={saveDisabled}
                  >
                    Save
                  </Button>
                  <Button
                    className="mr-1"
                    variant={"update"}
                    onClick={HodliDayUpdate}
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
            <div className="grid  grid-cols-1 md:grid-cols-12 gap-2 p-3  ">
              <div className="col-span-12  md:col-span-12">
                <Ainput
                  title={"Holiday Description"}
                  type={"text"}
                  handleInputChange={handleInputChange2}
                  name={"Holiday_Name"}
                  value={formData2?.Holiday_Name}
                />
              </div>
              <div className="col-span-12 md:col-span-6">
                <Ainput
                  title={"Holiday Date"}
                  type={"date"}
                  handleInputChange={handleInputChange2}
                  name={"Rec_Date"}
                  value={formData2?.Rec_Date}
                />
              </div>

              <div className="col-span-12 md:col-span-6">
                <Eselect
                  title={"Religion"}
                  handleInputChange={handleInputChange2}
                  name={"Rel_Code"}
                  option={relCode}
                  initialValue={formData2?.Rel_Code}
                  h={9}
                  isMulti={true}
                />
              </div>

              <div className="col-span-12 md:col-span-6">
                <Eselect
                  title={"Department"}
                  handleInputChange={handleInputChange2}
                  name={"Dept_Code"}
                  option={Department}
                  initialValue={formData2?.Dept_Code}
                  h={9}
                  isMulti={true}
                />
              </div>

              <div className="col-span-12 md:col-span-6">
                <Eselect
                  title={"Branch Location"}
                  handleInputChange={handleInputChange2}
                  name={"Loc_Code"}
                  option={Branch}
                  initialValue={formData2?.Loc_Code}
                  h={9}
                  isMulti={true}
                />
              </div>

              <div className="col-span-12 md:col-span-12 flex mt-2">
                <Acheckbox
                  handleInputChange={handleInputChange2}
                  label={"Partial Attendance (Half Holiday)"}
                  name={"Half_Holiday"}
                  value={formData2?.Half_Holiday}
                />
              </div>
            </div>
          </div>
          <div className="col-span-1 md:col-span-7 shadow-signUp  rounded-lg  dark:bg-primary dark:bg-opacity-10">
            <div className="w-full text-center  ">
              <DataTable
                columns={columns2}
                data={table2}
                onRowDoubleClick={handleRowDoubleClick2}
                height={"250px"}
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
