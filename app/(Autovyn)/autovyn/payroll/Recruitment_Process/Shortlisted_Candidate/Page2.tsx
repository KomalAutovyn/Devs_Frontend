"use client";
import Acheckbox from "@/components/atoms/Checkbox";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import SmallTitle from "@/components/atoms/smallTitle";
import { useFormData } from "./Context/FormDataContext";
import { useEffect, useState } from "react";
import Eselect from "@/components/atoms/Eselect";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AinputDate from "@/components/atoms/dateInput";
import CheckBoxDesign from "@/components/atoms/CheckBoxDesigned";

const bloodGroup = [
  { value: "A", label: "A" },
  { value: "B", label: "B" },
  { value: "AB", label: "AB" },
  { value: "O", label: "O" },
  { value: "O+", label: "O+" },
];



const StateOptions = [
  { value: "State1", label: "State 1" },
  { value: "State2", label: "State 2" },
  { value: "State3", label: "State 3" },
];
const relCode = ([
  { value: "1", label: "HINDU" },
  { value: "2", label: "MUSLIMS" },
  { value: "3", label: "SIKH" },
  { value: "4", label: "CHRISTIAN" },
  { value: "5", label: "JAIN" },
  { value: "6", label: "BUDDHA" },
  { value: "7", label: "PERSIANS" },
])

interface RowData3 {
  SNo: string;
  Emp_Family_name: string;
  Emp_Family_Address: string;
  Emp_Family_Relation: string;
  Emp_Family_Profession: string;
  Emp_Family_Gender: string;
}

const Page2 = ({ cityoption, STATEoption ,flag}) => {
  const user = useCurrentUser()
  const { formData, setFormData } = useFormData();
  const [selectedRowIndex, setSelectedRowIndex] = useState(-1);
  const [errors, setErrors] = useState({});

  const [flageData, setflageDataData] = useState<boolean>(false); // Initialize state as false

  useEffect(() => {
    // Check if flageData is equal to 'true'
    if (flag == "true") {
      console.log("run if condition");
      setflageDataData(false); // Convert flageData value to true if it's 'true'
    } else {
      console.log("run else condition");
      setflageDataData(true); // Otherwise, set it to false
    }
  }, [flag]); // Dependency array, rerun when flageData changes

  // Log flageData after it updates
  useEffect(() => {
    console.log(flageData, "flageData", typeof flageData); // Log the updated flageData
  }, [flageData]); // Runs when flageData changes




  const validateEmail = (value: string) => {
    const regex = /^[^\s@'"`;,]+@[^\s@'"`;,]+\.[^\s@'"`;,]+$/;
    return regex.test(value);
  };

  const handleInput = (name: string, value: string) => {
    handleInputChange(name, value);
    let isValid = true;
    if (!value?.trim()) {
      isValid = false;
    } else if (name === "ALTERNET_MAIL") {
      isValid = validateEmail(value);
    }
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value?.trim() ? !isValid : true,
    }));
  };

  const handleInputChange = (name: string, value: any) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handelCheckBox = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;

    if (name === "Copy to Current Address" && checked) {
      const { PERMANENTADDRESS1, PCITY, PPINCODE, PSTATE } = formData;
      setFormData((prevFormData) => ({
        ...prevFormData,
        CURRENTADDRESS1: PERMANENTADDRESS1,
        CCITY: PCITY,
        CPINCODE: PPINCODE,
        CSTATE: PSTATE,
      }));
    }
    else if (name === "Copy to Current Address" && !checked) {
      setFormData((prevFormData) => ({
        ...prevFormData,
        CURRENTADDRESS1: "",
        CCITY: "",
        CPINCODE: "",
        CSTATE: "",
      }));
    }
  };

  const formatDate = (dateString: any) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();
    if (month < 10) {
      month = `0${month}`;
    }
    if (day < 10) {
      day = `0${day}`;
    }
    return `${year}-${month}-${day}`
  };

  return (
    <div className="w-full">
      <div className="w-full rounded-md">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 xl:col-span-6 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 mt-2">
            <div className="p-2">
              <SmallTitle text="Family Detail" />

              <hr className="text-body-color p-2" />
              <div className="grid grid-cols-12 gap-2 p-2">
              <div className="col-span-6 sm:col-span-4">
                  <Ainput
                    type="text"
                    max={"100"}
                    title="Father's Name"
                    name="FATHERNAME"
                    value={formData?.FATHERNAME}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                    className="uppercase"

                  />
                </div>
                
                <div className="col-span-6 sm:col-span-4">
                  <Ainput
                    type="number"
                    title="Father's Mob No."
                    name="Father_Mob"
                    max={"10"}
                    value={formData?.Father_Mob}
                    handleInputChange={handleInputChange}
                    onInput={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      e.target.value = value.slice(0, 10);
                    }}
                    disabled={flageData}
                  />
                </div>
                <div className="col-span-6 sm:col-span-4">
                  <Ainput
                    type="text"
                    title="Spouse's Name"
                    name="SPOUSENAME"
                    max={"100"}
                    value={formData?.SPOUSENAME}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                    className="uppercase"

                  />
                </div>
                <div className="col-span-6 sm:col-span-4">
                  <Ainput
                    type="text"
                    max={"100"}
                    title="Mother Name"
                    name="MOTHERNAME"
                    value={formData?.MOTHERNAME}
                    disabled={flageData}
                    handleInputChange={handleInputChange}
                    className="uppercase"

                  />
                </div>
                <div className="col-span-6 sm:col-span-4">
                  <Ainput
                    type="number"
                    max={"10"}
                    title="Mother Mob No."
                    name="Mother_Mob"
                    value={formData?.Mother_Mob}
                    disabled={flageData}
                    handleInputChange={handleInputChange}
                    onInput={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      e.target.value = value.slice(0, 10);
                    }}
                  />
                </div>
                <div className="col-span-6 sm:col-span-4">

                  {/* <Ainput
                    type="text"
                    title="Religion"
                    name="RELIGION1 || RELIGION"
                    value={formData?.RELIGION1?.trim() || formData?.RELIGION?.trim() || ""}
                    handleInputChange={handleInputChange}
                  /> */}

                  <Eselect
                    h={"9"}
                    title={"RELIGION:"}
                    option={relCode}
                    handleInputChange={handleInputChange}
                    name={"RELIGION1 || RELIGION"}
                    disabled={flageData}
                    initialValue={formData?.RELIGION1?.trim() || formData?.RELIGION?.trim() || ""}
                  />
                </div>
                <div className="col-span-6 sm:col-span-4">
                  <Ainput
                    type="taxt"
                    title="Email Address"
                    name="ALTERNET_MAIL"
                    max={"40"}
                    value={formData?.ALTERNET_MAIL}
                    handleInputChange={handleInput}
                    errorMessage={errors.ALTERNET_MAIL ? "Invalid Email Address" : ""}
                    disabled={flageData}
                  />
                </div>
                <div className="col-span-6 sm:col-span-4">
                  <AinputDate
                    type="date"
                    title="Date of Birth (DOB)"
                    name="DOB"
                    value={formatDate(formData?.DOB)}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                  />
                </div>
                <div className="col-span-6 sm:col-span-4">
                  <AinputDate
                    type="date"
                    title="Date of Anniversary"
                    name="DOM"
                    value={formatDate(formData.DOM)}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                  />
                </div>
                
                
                <div className="col-span-6 sm:col-span-4">
                  <SelectSearch
                    title="Blood Group"
                    name="BLOODGROUP"
                    options={bloodGroup}
                    selectedValue={formData?.BLOODGROUP}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                  />
                </div>
                <div className="col-span-6 sm:col-span-4">
                  <Ainput
                    type="number"
                    title="Height (In Feet)"
                    name="EMPHEIGHT"
                    max={"2"}
                    value={formData?.EMPHEIGHT}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                  />
                </div>
                <div className="col-span-6 sm:col-span-4">
                  <Ainput
                    type="number"
                    title="Weight (In Kg)"
                    name="EMPWEIGHT"
                    max={"3"}
                    value={formData?.EMPWEIGHT}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                  />
                </div>
                
               
              </div>
            </div>
          </div>
          <div className="col-span-12 xl:col-span-6 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 mt-2">
            <div className="p-2">
              <SmallTitle text="Address information" />
              <hr className="text-body-color p-2" />

              <div className="grid grid-cols-12 mt-2 gap-2">
                <div className="col-span-12 sm:col-span-6">
                  <Ainput
                    type="text"
                    title="Permanent Address"
                    name="PERMANENTADDRESS1"
                    max={"250"}
                    value={formData?.PERMANENTADDRESS1}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <Eselect
                    h={"9"}
                    option={cityoption}
                    title="Permanent City"
                    name="PCITY"
                    initialValue={formData?.PCITY ? formData?.PCITY.toString() : null}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <Ainput
                    type="number"
                    title="Pincode"
                    name="PPINCODE"
                    max={"6"}
                    value={formData?.PPINCODE}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                  />
                </div>
                <div className="col-span-12 sm:col-span-6">
                  <div className="">
                    <Eselect
                      h={"9"}
                      option={STATEoption}
                      title="State"
                      name="PSTATE"
                      initialValue={formData?.PSTATE ? formData?.PSTATE.toString() : null}
                      handleInputChange={handleInputChange}
                      disabled={flageData}
                    />
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-6 flex justify-start items-center gap-2">
                  {/* <Acheckbox
                    name="Copy to Current Address"
                    handleInputChange={handleInputChange}
                    label="Copy to Current Address"
                  /> */}

                  <input
                    type="checkbox"
                    name="Copy to Current Address"
                    id=""
                    className="h-4 w-4 mt-5 bg-white dark:bg-primary dark:bg-opacity-10"
                    onChange={handelCheckBox}
                    disabled={flageData}
                  />
                  <label htmlFor=""
                    className="block uppercase mt-5  text-xs font-bold mb-1  text-black dark:text-white">Copy to Current Address</label>


                </div>
                <div className="col-span-12 sm:col-span-6">
                  <div className=" ">
                    <Ainput
                      type="text"
                      title="Current Address"
                      name="CURRENTADDRESS1"
                      max={"250"}
                      value={formData?.CURRENTADDRESS1?.trim() || ""}
                      handleInputChange={handleInputChange}
                      disabled={flageData}
                    />
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <div className="">
                    <Eselect
                      h={"9"}
                      option={cityoption}
                      title="Current City"
                      name="CCITY"
                      initialValue={formData?.CCITY ? formData?.CCITY.toString() : null}
                      handleInputChange={handleInputChange}
                      disabled={flageData}
                    />
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <div className="">
                    <Ainput
                      type="number"
                      title="Pincode"
                      max={"6"}
                      name="CPINCODE"
                      value={formData?.CPINCODE}
                      disabled={flageData}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <div className=" ">
                    <Eselect
                      h={"9"}
                      title="State"
                      name="CSTATE"
                      initialValue={formData?.CSTATE ? formData?.CSTATE.toString() : null}
                      option={STATEoption}
                      handleInputChange={handleInputChange}
                      disabled={flageData}
                    />
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <div className=" ">
                    <Ainput
                      type="number"
                      title="Mobile Number:"
                      name="MOBILENO"
                      max={"10"}
                      value={formData?.MOBILENO}
                      handleInputChange={handleInputChange}
                      onInput={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        e.target.value = value.slice(0, 10);
                      }}
                      disabled={flageData}
                    />
                  </div>
                </div>
                <div className="col-span-12 sm:col-span-6">
                  <div className=" ">
                    <Ainput
                      type="number"
                      title="Landline Number:"
                      name="MOBILE_NO"
                      max={"10"}
                      value={formData?.MOBILE_NO}
                      handleInputChange={handleInputChange}
                      onInput={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        e.target.value = value;
                      }}
                      disabled={flageData}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div >
  );
};

export default Page2;
