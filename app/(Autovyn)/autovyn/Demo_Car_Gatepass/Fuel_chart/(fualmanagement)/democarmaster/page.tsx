"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "@/components/Templates/reactTable";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { useFormData } from "../Context/FormDataContext";
import HashloaderComponent from "@/components/Templates/hashloader";
import { MdAccountCircle } from "react-icons/md";
import { Car } from "lucide-react";

const columns = [
  { Header: "vehicle Reg. No.", accessor: "VEH_REGNO" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "engine no.", accessor: "ENGINE_NO" },
  { Header: "registered branch", accessor: "RegisteredBranch" },
  { Header: "colour", accessor: "CarColour" },
  { Header: "model variant", accessor: "ModelName" },
  { Header: "model group ", accessor: "ModelGroup" },
  { Header: "km's driven", accessor: "KM_DRIVEN" },
  { Header: "fuel type", accessor: "FUEL_TYPE" },
  { Header: "Average", accessor: "AVERAGE" },
  { Header: "Vehicle Type", accessor: "VehicleTypeName" },
  { Header: "Responsible Person", accessor: "RESP_PERSON" },
  { Header: "Insurance No", accessor: "INSU_POL_NO" },
  { Header: "Insurance Date", accessor: "INSU_POL_DATE", Cell: ({ value }) => value ? new Date(value).toLocaleDateString(): null},
  { Header: "PUC Issue Date", accessor: "PUC_ISSUE_DATE", Cell: ({ value }) => value ? new Date(value).toLocaleDateString(): null},
  { Header: "Registration Name", accessor: "REGISTRATION_NAME" },
  { Header: "Hypothecation Status", accessor: "HYP_STAT" },
  { Header: "Audit Date", accessor: "AUDIT_DATE", Cell: ({ value }) => value ? new Date(value).toLocaleDateString() : null },
  { Header: "Audit Remark", accessor: "AUDIT_REM" },
  { Header: "Remark", accessor: "REMARK" },
];

const optionfueltype = [
  { value: "PETROL", label: "PETROL" },
  { value: "DIESEL", label: "DIESEL" },
  { value: "CNG", label: "CNG" },
  { value: "ELECTRIC", label: "ELECTRIC" },
  { value: "GASOLINE", label: "GASOLINE" },
];
const VehType = [
  { value: "Demo", label: "Demo" },
  { value: "Loaner", label: "Loaner" },
  { value: "Spare_Parts", label: "Spare Parts" },
  { value: "MOSS", label: "MOSS" },
  { value: "Shuttle", label: "Shuttle" },
  { value: "2_Wheeler", label: "2 Wheeler" },
  { value: "MDS", label: "MDS" },
];

const Democarmaster = () => {
  const router = useRouter();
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
  const user = useCurrentUser();
  const [isLoading, setIsLoading] = useState(false);
  const [VehType, setVehType] = useState([]);
  const { formData1, setFormData1 } = useFormData();
  const [formdata, setFormdata] = useState({
    VEH_REGNO: "",
    CHAS_NO: "",
    ENGINE_NO: "",
    MODEL_GROUP: "",
    MODEL_NAME: "",
    VEH_COLOUR: "",
    FUEL_TYPE: "",
    REG_BRANCH: "",
    AVERAGE: "",
    KM_DRIVEN: "",
    VEH_TYPE: "",
    RESP_PERSON: "",
    INSU_POL_NO: "",
    INSU_POL_DATE: "",
    PUC_ISSUE_DATE: "",
    REGISTRATION_NAME: "",
    HYP_STAT: "",
    AUDIT_DATE: "",
    AUDIT_REM: "",
    REMARK: "",
    Department_Type: "",
    LOC_CODE: user?.branch,
    Created_by: user?.name,
  });

  const [modelgroup, setModelgroup] = useState([]);
  const [modelname, setModelname] = useState([]);
  const [color, setColor] = useState([]);
  const [branch, setBranch] = useState([]);
  const [tabledata, setTabledata] = useState([]);

  const handlechange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    Fatchmodel_group_color_branch();
  }, []);

  const Fatchmodel_group_color_branch = async () => {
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
      // console.log(result.data.ModelGroup);
      setModelgroup(result.data.ModelGroup);
      setColor(result.data.color);
      setBranch(result.data.branch);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    Fatch_tabledata();
  }, []);
  const Fatch_tabledata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/DemoCarFetch`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTabledata(result.data.DemoCar);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (formdata.MODEL_GROUP) {
      Fatchmodelname();
    }
  }, [formdata.MODEL_GROUP]);
  const Fatchmodelname = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/ModelDetails`,
        {
          ModelGroup: formdata.MODEL_GROUP,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setModelname(result.data.Models);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const savedata = async () => {

    const branches = Array.isArray(user?.branch)
    ? user.branch
    : typeof user?.branch === "string"
    ? user.branch.split(",")
    : [];

  if (branches.length > 1) {
    showSideAlert("Select only one Branch and refresh", "info");
    return;
  }
    try {
      if (formdata.VEH_REGNO == "") {
        showSideAlert("Please Fill Vehicle Register Number", "error");
      } else if (formdata.CHAS_NO == "") {
        showSideAlert("Please Fill Vehicle Chassis Number", "error");
      } else if (formdata.ENGINE_NO == "") {
        showSideAlert("Please Fill Vehicle Engine Number", "error");
      } else if (formdata.MODEL_GROUP == "") {
        showSideAlert("Please Fill Vehicle Model Group", "error");
      } else if (formdata.MODEL_NAME == "") {
        showSideAlert("Please Fill Vehicle Model Name", "error");
      } else if (formdata.FUEL_TYPE == "") {
        showSideAlert("Please Fill Vehicle Fuel Type", "error");
      } else if (formdata.AVERAGE == "") {
        showSideAlert("Please Fill Vehicle Average", "error");
      } else if (formdata.VEH_COLOUR == "") {
        showSideAlert("Please Fill Vehicle Color", "error");
      } else if (formdata.KM_DRIVEN == "") {
        showSideAlert("Please Fill Vehicle Km's Driven", "error");
      } else if (formdata.REG_BRANCH == "") {
        showSideAlert("Please Fill Vehicle Registered Branch", "error");
      }  else if (!formdata.Department_Type) {
        showSideAlert("Please Fill Department_Type", "info");
      } else {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/fuel/insertData`,
          formdata,
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        console.log(result, "iresult");
        if (result.status == 201) {
          Swal.fire({
            icon: "warning",
            title: result.data.message,
          });
          setIsLoading(false);
        } else if (result.status == 200) {
          Swal.fire({
            icon: "success",
            title: "Data Save Successfully",
          });
          setIsLoading(false);
          Fatch_tabledata();
          setFormdata({
            VEH_REGNO: "",
            CHAS_NO: "",
            ENGINE_NO: "",
            MODEL_GROUP: "",
            MODEL_NAME: "",
            VEH_COLOUR: "",
            FUEL_TYPE: "",
            REG_BRANCH: "",
            AVERAGE: "",
            KM_DRIVEN: "",
            VEH_TYPE: "",
            RESP_PERSON: "",
            INSU_POL_NO: "",
            INSU_POL_DATE: "",
            PUC_ISSUE_DATE: "",
            REGISTRATION_NAME: "",
            HYP_STAT: "",
            AUDIT_DATE: "",
            AUDIT_REM: "",
            REMARK: "",
            LOC_CODE: user?.branch,
            Created_by: user?.name,
            Department_Type: "",
          });
        }
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const doubleclicked = (row) => {
    setFormData1({ VEH_REGNO1: row.VEH_REGNO });
    router.push("/autovyn/Demo_Car_Gatepass/Fuel_chart/democarfuelslip");
  };

  const handleBack = () => {
    history.back();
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
  
  const VehType1 = [
    { value: 0, label: "DEMO" },
    { value: 1, label: "PERSONAL" },
    { value: 2, label: "INTERBRANCH" },
    { value: 3, label: "EVENT" },
  ];
  
  const VehType2 = [
    { value: 0, label: "LOANER" },
    { value: 1, label: "PERSONAL" },
    { value: 2, label: "SHUTTLE" },
    { value: 3, label: "EVENT" },
    { value: 4, label: "MOS" },
    { value: 5, label: "SPARE PARTS" },
  ];
  
  const VehType3 = [
    { value: 0, label: "EMPLOYEE" },
    { value: 1, label: "2 WHEELER" },
  ];
  
  const optionfueltype = [
    { value: "PETROL", label: "PETROL" },
    { value: "DIESEL", label: "DIESEL" },
    { value: "CNG", label: "CNG" },
    { value: "ELECTRIC", label: "ELECTRIC" },
    { value: "GASOLINE", label: "GASOLINE" },
  ];
  
  useEffect(() => {
    console.log("Selected Department Type:", formdata.Department_Type); // Debugging

    if (formdata.Department_Type == 0) {
      setVehType(VehType1);
    } else if (formdata.Department_Type == 1) {
      setVehType(VehType2);
    } else if (formdata.Department_Type == 2) {
      setVehType(VehType3);
    } else {
      setVehType([]);
    }

    // Reset VEH_TYPE when department changes
    setFormdata((prev) => ({ ...prev, VEH_TYPE: null }));
  }, [formdata.Department_Type]);


  return (
    <div className="dark:bg-primary dark:bg-opacity-10">
      <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
      <Car size={28} /> {/* Example car icon */}
      DEMO Car Master
    </div>
    <div className="flex">
      <Button className="ml-1" variant="print" onClick={handleBack}>
        Back
      </Button>
    </div>
  </div>
</div>

      <div className="grid grid-cols-12 gap-2 pl-2 pr-2 shadow-signUp pb-2 ">
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            redlabel="*"
            title={"Vehicle Reg. No"}
            name="VEH_REGNO"
            value={formdata.VEH_REGNO}
            handleInputChange={handlechange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            redlabel="*"
            title={"Chassis No."}
            name="CHAS_NO"
            value={formdata.CHAS_NO}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            redlabel="*"
            title={"Engine No."}
            name="ENGINE_NO"
            value={formdata.ENGINE_NO}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <SelectSearch
            redlabel="*"
            title={"Model Group"}
            selectedValue={formdata.MODEL_GROUP}
            name={"MODEL_GROUP"}
            options={modelgroup}
            handleInputChange={handlechange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <SelectSearch
            redlabel="*"
            title={"Model Name"}
            selectedValue={formdata.MODEL_NAME}
            name={"MODEL_NAME"}
            options={modelname}
            handleInputChange={handlechange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <SelectSearch
            redlabel="*"
            title={"Fuel Type"}
            options={optionfueltype}
            selectedValue={formdata.FUEL_TYPE}
            name={"FUEL_TYPE"}
            handleInputChange={handlechange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            redlabel="*"
            title={"Average "}
            name="AVERAGE"
            value={formdata.AVERAGE}
            handleInputChange={handlechange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <SelectSearch
            redlabel="*"
            title={"Color"}
            selectedValue={formdata.VEH_COLOUR}
            name={"VEH_COLOUR"}
            options={color}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            redlabel="*"
            type="number"
            title={"KM's Driven"}
            name="KM_DRIVEN"
            value={formdata.KM_DRIVEN}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <SelectSearch
            redlabel="*"
            title={"Registered Branch"}
            selectedValue={formdata.REG_BRANCH}
            name={"REG_BRANCH"}
            options={branch}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <SelectSearch
            title="Department Type"
            options={option}
            handleInputChange={handlechange}
            name="Department_Type"
            redlabel={"*"}
            selectedValue={formdata.Department_Type}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <SelectSearch
            title={"Vehicle Type"}
            selectedValue={formdata.VEH_TYPE}
            name={"VEH_TYPE"}
            options={VehType}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            type="text"
            title={"Responsible Person"}
            name="RESP_PERSON"
            value={formdata.RESP_PERSON}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            type="text"
            title={"Insurance Policy No."}
            name="INSU_POL_NO"
            value={formdata.INSU_POL_NO}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            type="date"
            title={"Insurance Policy Date"}
            name="INSU_POL_DATE"
            value={formdata.INSU_POL_DATE}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            type="date"
            title={"PUC Issue Date"}
            name="PUC_ISSUE_DATE"
            value={formdata.PUC_ISSUE_DATE}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            type="text"
            title={"Registration Name"}
            name="REGISTRATION_NAME"
            value={formdata.REGISTRATION_NAME}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            type="text"
            title={"Hypothecation Status"}
            name="HYP_STAT"
            value={formdata.HYP_STAT}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3">
          <Ainput
            type="date"
            title={"Audit Date"}
            name="AUDIT_DATE"
            value={formdata.AUDIT_DATE}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-6">
          <Ainput
            type="text"
            title={"Audit Remark"}
            name="AUDIT_REM"
            value={formdata.AUDIT_REM}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-6">
          <Ainput
            type="text"
            title={"Remark"}
            name="REMARK"
            value={formdata.REMARK}
            handleInputChange={handlechange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-3 mt-5">
          <Button variant={"update"} onClick={savedata}>
            + Save
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2   shadow-signUp mt-3 dark:bg-primary dark:bg-opacity-10">
        <div className="col-span-12  pb-4 mb-4">
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={doubleclicked}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};
export default Democarmaster;
