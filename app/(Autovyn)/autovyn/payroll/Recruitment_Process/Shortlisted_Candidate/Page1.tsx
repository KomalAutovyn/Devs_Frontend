"use client"
import Acheckbox from "@/components/atoms/Checkbox";
import SmallTitle from "@/components/atoms/smallTitle";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "./Context/FormDataContext";
import AinputDate from "@/components/atoms/dateInput";
 

const Page1 = ({flag}) => {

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



  const user = useCurrentUser();
  const [errors, setErrors] = useState({});
  const { formData, setFormData } = useFormData()
  const yesno = [
    { value: "0", label: "YES" },
    { value: "1", label: "NO" },
  ];
  const boolean = [
    { value: "0", label: "YES" },
    { value: "1", label: "NO" },
  ];


  useEffect(() => {
    console.log(formData, "formData");
  }, [formData]);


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
    return `${year}-${month}-${day}`;
  };
  const handleInputChange = (name: any, value: any) => {
    if (name === "UID_NO") {
      value = value.slice(0, 12);
    }
    if (name === "PANNO") {
      value = value.toUpperCase();
    }
    if (name === "PASSPORTNO") {
      value = value.toUpperCase();
    }
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

  };
  const validateEmail = (value: string) => {
    const regex = /^[^\s@'"`;,]+@[^\s@'"`;,]+\.[^\s@'"`;,]+$/;
    return regex.test(value);
  };
  const validatePanCard = (value: string) => {
    const regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return regex.test(value.toUpperCase());
  };
  const validateAadhar = (value: any) => {
    const regex = /^[0-9]{12}$/;
    return regex.test(value);
  };
  const validatePassportNumber = (value: string) => {
    const regex = /^[A-Z]{1,2}[0-9]{6,7}$/;
    return regex.test(value.toUpperCase());
  };
  const handleInput = (name: string, value: string) => {
    handleInputChange(name, value);
    let isValid = true;
    if (!value?.trim()) {
      isValid = false;
    } else if (name === "CORPORATEMAILID") {
      isValid = validateEmail(value);
    } else if (name === "PANNO") {
      isValid = validatePanCard(value);
    } else if (name === "UID_NO") {
      isValid = validateAadhar(value)
    } else if (name === "PASSPORTNO") {
      isValid = validatePassportNumber(value)
    }
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value?.trim() ? !isValid : true,
    }));
  };


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4  w-full ">
      <div className="col-span-1 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 md:col-span-2 lg:col-span-1">
        <div className="p-2">
          <SmallTitle text="Basic Joining Details" />
          <hr className=" text-body-color" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <div className="p-1">
              <AinputDate
                type="date"
                value={formData.Interview_Date ? formatDate(formData?.Interview_Date.toString().trim()) : ""}
                title="Date of Interview"
                name="Interview_Date"
                handleInputChange={handleInputChange}
                disabled={flageData}
              />
            </div>
            <div className="p-1">
              <SelectSearch
                title="Emp. Status"
                options={yesno}
                name={"EMP_STATUS"}
                selectedValue={formData?.EMP_STATUS}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>
            <div className="p-1">
              <AinputDate
                type="date"
                title="Date of Joining"
                name="CURRENTJOINDATE"
                value={formatDate(formData?.CURRENTJOINDATE?.toString().trim())}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>
            <div className="p-1">
              <SelectSearch
                title="Induction Status"
                name="Induction_Done"
                options={boolean}
                selectedValue={formData?.Induction_Done}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>
            <div className="p-1">
              <Ainput
                type="number"
                title="Prob. Period (days)"
                name="PROBATIONPERIOD"
                id="PROBATIONPERIOD"
                max={"2"}
                value={formData?.PROBATIONPERIOD}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>
            <div className="p-1">
              <AinputDate
                type="date"
                title="Probation Period"
                name="Prob_period"
                id="Prob_period"
                
                value={formatDate(formData?.Prob_period)}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>
            <div className="p-1">
              <Ainput
                value={formData?.CORPORATEMAILID}
                type="email"
                title="Official Email"
                name="CORPORATEMAILID"
                id="CORPORATEMAILID"
                max={"70"}
                handleInputChange={handleInput}
                errorMessage={errors.CORPORATEMAILID ? "Invalid Email Address" : ""}
                disabled={flageData}

              />
            </div>

            <div className="p-1">
              <Ainput
                type="text"
                title="Mobile Number"
                name="MOBILE_NO"
                id="MOBILE_NO"
                max={"10"}
                value={formData?.MOBILE_NO}
                handleInputChange={handleInputChange}
                onInput={(e) => {
                  const value = e.target.value.replace(/\D/g, '');
                  e.target.value = value.slice(0, 10);
                }}
                disabled={flageData}

              />
            </div>
            <div className="p-1">
              <Ainput
                type="text"
                title="Skills"
                max={"100"}
                value={formData?.SKILLS}
                name="SKILLS"
                id="SKILLS"
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>
            <div className="p-1">
              <Ainput
                type="text"
                title="Emp. Punch Code"
                name="PAY_CODE"
                id="PAY_CODE"
                max={"30"}
                value={formData?.PAY_CODE}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-1 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 md:col-span-2 lg:col-span-1">
        <div className="p-2">
          <SmallTitle text="Employee Identity" />
          <hr className="text-body-color " />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <div className="p-1">
              <Ainput
                type="text"
                title="PAN Card No."
                name="PANNO"
                id="PANNO"
                max={"10"}
                value={formData?.PANNO}
                handleInputChange={handleInput}
                errorMessage={errors.PANNO ? "Invalid PAN Card Number" : ""}
                disabled={flageData}

              />
            </div>
            <div className="p-1 mt-4">
              <Acheckbox
                name={"PAN_VERIFICATION"}
                handleInputChange={handleInputChange}
                label={"PAN Card Verification"}
                value={formData?.PAN_VERIFICATION}
                disabled={flageData}

              />
            </div>
            <div className="p-1">
              <Ainput
                type="text"
                title="Aadhar Card No."
                name="UID_NO"
                id="UID_NO"
                max={"12"}
                value={formData?.UID_NO}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>

            <div className="p-1 mt-4">
              <Acheckbox
                name={"AADHAR_VERIFICATION"}
                handleInputChange={handleInputChange}
                label={"Aadhar verification"}
                value={formData?.AADHAR_VERIFICATION}
                disabled={flageData}

              />
            </div>

            <div className="p-1">
              <Ainput
                type="text"
                max={"15"}
                title="Passport No."
                name="PASSPORTNO"
                id="PASSPORTNO"
                value={formData?.PASSPORTNO?.trim()}
                handleInputChange={handleInput}
                errorMessage={errors.PASSPORTNO ? "Invalid PassPort No." : ""}
                disabled={flageData}


              />
            </div>

            <div className=" p-1 mt-4">
              <Acheckbox
                name={"PASSPORT_VERIFICATION"}
                handleInputChange={handleInputChange}
                label={"Passport Doc. Verified"}
                value={formData?.PASSPORT_VERIFICATION}
                disabled={flageData}

              />
            </div>

            <div className="p-1">
              <AinputDate
                type="date"
                title="Passport Expiry Date"
                name="PASSEXPIRYDATE"
                id="PASSEXPIRYDATE"
                value={(formData?.PASSEXPIRYDATE)}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>

            <div className="p-1">
              <Ainput
                type="text"
                title="Driving Lic. No."
                name="DRIVINGLIC_ISSUEPALACE"
                id="DRIVINGLIC_ISSUEPALACE"
                max={"16"}
                value={formData?.DRIVINGLIC_ISSUEPALACE}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>

            <div className="p-1">
              <AinputDate
                type="date"
                title="Driving Lic. Issus Date"
                name="DRIVINGLIC_ISSUEDATE"
                id="DRIVINGLIC_ISSUEDATE"
                value={formatDate(formData?.DRIVINGLIC_ISSUEDATE)}
                handleInputChange={handleInputChange}
                disabled={flageData}

              />
            </div>
            <div className="p-1 mt-4">
              <Acheckbox
                name={"DRIVING_VERIFICATION"}
                handleInputChange={handleInputChange}
                label={"Driving Lic. verified"}
                value={formData?.DRIVING_VERIFICATION}
                disabled={flageData}

              />
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page1;
