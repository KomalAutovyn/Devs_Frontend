"use client";
import { cn } from "@/lib/utils";
import { FaShieldAlt, FaUsers } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import Ainput from "../../Input";
import SmallTitle from "@/components/atoms/smallTitle";
import { useEffect, useState } from "react";
import DataTable from "../../reactTable";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";
import SelectSearch from "../../Select";
import { useToast } from "@/components/ui/use-toast";
import { useSearchParams } from "next/navigation";
import MediumTitle from "@/components/atoms/MediumTitle";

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

const monthsArray = [
  { label: "Apr", value: 4 },
  { label: "May", value: 5 },
  { label: "Jun", value: 6 },
  { label: "Jul", value: 7 },
  { label: "Aug", value: 8 },
  { label: "Sep", value: 9 },
  { label: "Oct", value: 10 },
  { label: "Nov", value: 11 },
  { label: "Dec", value: 12 },
  { label: "Jan", value: 1 },
  { label: "Feb", value: 2 },
  { label: "Mar", value: 3 },
];
interface CreTargets {
  Misc_Name?: string | null;
  misc_code?: string | null;
  Misc_Mob?: string | null;
  Loc_code?: string | null;
  misc_abbr?: string | null;
  Misc_Phon?: number | null;
  Created_by?: string | null;
}

export default function CardDemo({ className, ...props }: CardProps) {
  const user = useCurrentUser();
  const { toast } = useToast();
  const initialCreTargets: CreTargets = {
    Misc_Name: null,
    misc_code: null,
    Misc_Mob: null,
    Loc_code: user?.branch,
    Created_by: user?.name,
    Misc_Phon: null,
    misc_abbr: null,
  };
  const [Formdata, setFormdata] = useState(initialCreTargets);
  const [tabledata1, setTabledata1] = useState([]);
  const [errors, setErrors] = useState({});
  const [showUpdateButton, setShowUpdateButton] = useState(false);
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
    if (!value?.trim()) {
      isValid = true;
    } else if (name === "Misc_Mob") {
      isValid = validateMobile(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value?.trim() ? !isValid : true,
    }));
  };
  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/ViewExecutive`,
        { branch: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response.data, "response.data");
      setTabledata1(response.data.result);
    } catch (error) {
      // Handle the error here
      console.error(
        "An error occurred while fetching advanced deduction data:",
        error
      );
      // Optionally, show an error message to the user
    }
  };

  const saveData = async () => {
    if (!Formdata.Misc_Name) {
      showSideAlert("User Name must be Selected", "info");
      return;
    }
    if (errors.Misc_Mob) {
      toast({
        title: "Invalid Contact Number",
        variant: "destructive",
      });
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/SaveExecutive`,
        {
          Misc_Name: Formdata.Misc_Name,
          Misc_Mob: Formdata.Misc_Mob,
          Loc_code: Formdata.Loc_code,
          Misc_Phon: Formdata.Misc_Phon,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "User Saved successfully",
        });
        await fetchData();
        setFormdata(initialCreTargets);
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error?.response.data,
      });
    }
  };

  const updateData = async () => {
    if (!Formdata.Misc_Name) {
      showSideAlert("Please Select UserName", "info");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/UpdateExecutive`,
        {
          Misc_Name: Formdata.Misc_Name,
          Misc_Mob: Formdata.Misc_Mob,
          Loc_code: Formdata.Loc_code,
          Misc_Phon: Formdata.Misc_Phon,
          Misc_Abbr: Formdata.misc_abbr,
          misc_code: Formdata.misc_code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "User Saved successfully",
        });
        await fetchData();
        setFormdata(initialCreTargets);
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error?.response.data,
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (name, value) => {
    console.log(name, value, "snksd");
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const columns1 = [
    { Header: "SRNo.", accessor: "misc_code" },
    { Header: "User Name", accessor: "Misc_Name" },
    { Header: "Mobile No.", accessor: "Misc_Mob" },
    { Header: "Location", accessor: "Loc_code" },
    { Header: "Email", accessor: "Misc_Phon" },
    { Header: "Expiry Date", accessor: "misc_abbr" },
  ];

  const handleRowDoubleClick = (rowData) => {
    setFormdata((prev) => ({
      ...prev,
      Misc_Name: rowData.Misc_Name,
      Misc_Name: rowData.Misc_Name,
      Misc_Mob: rowData.Misc_Mob,
      Loc_code: rowData.Loc_code,
      Misc_Phon: rowData.Misc_Phon,
      misc_code: rowData.misc_code,
      misc_abbr: rowData.misc_abbr,
    }));
    setShowUpdateButton(true);
    console.log(Formdata, "formdata");
  };

  return (
    <main className="grid grid-cols-12 w-full gap-2">
      <div className="col-span-12 xl:col-span-4  md:col-span-12 ">
        <div className="justify-center p-1 shadow dark:bg-primary dark:bg-opacity-10 rounded-lg">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="col-span-6  md:col-span-6 md:gap-2">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <FaShieldAlt size={34} className="" title="Payroll" />
                </div>
              </div>
              <div className="col-span-6  md:col-span-6 md:gap-2">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <Button
                    variant={"print"}
                    onClick={() => window.history.back()}
                  >
                    back
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-3">
            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <Ainput
                value={Formdata.Misc_Name}
                handleInputChange={handleInputChange}
                title="User Name"
                name={"Misc_Name"}
                type="text"
              />
            </div>

            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <Ainput
                handleInputChange={handleInputChange1}
                value={Formdata.Misc_Mob}
                title="Mobile Number"
                name={"Misc_Mob"}
                type="number"
                errorMessage={errors.Misc_Mob ? "Invalid Number" : ""}
              />
            </div>

            {/* <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={Formdata.Loc_code}
                title="Location"
                name={"Loc_code"}
                type="text"
              />
            </div> */}

            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={Formdata.Misc_Phon}
                title="Email"
                name={"Misc_Phon"}
                type="text"
              />
            </div>
            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={Formdata.misc_abbr}
                title="Expiry Date"
                name={"misc_abbr"}
                type="date"
              />
            </div>


            <Button
              className="lg:col-span-12 md:col-span-12 col-span-12 mt-4"
              variant="save"
              onClick={saveData}
              disabled={showUpdateButton}
            >
              Save
            </Button>
            {showUpdateButton && (
              <Button
                className="lg:col-span-12 md:col-span-12 col-span-12 mt-4"
                variant="update"
                onClick={updateData}
              >
                Update
              </Button>
            )}

            <div className="py-7"></div>
          </div>
        </div>
      </div>
      <div className="col-span-12 xl:col-span-8  md:col-span-12 mt-1">
        <div className="justify-center  ">
          <Card className={cn("w-full", className)} {...props}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6  ">
              <div className="flex items-center justify-start ">
                <FaShieldAlt size={34} className="" title="Payroll" />
                <div className="p-1 ">
                  <MediumTitle text={`Executive view`} />
                </div>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12">
                <DataTable
                  columns={columns1}
                  data={tabledata1}
                  onRowDoubleClick={handleRowDoubleClick}
                  excelname={"Executive_List"}
                  filterPosition="FilterData"
                            numericFilterColumns={[]}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
