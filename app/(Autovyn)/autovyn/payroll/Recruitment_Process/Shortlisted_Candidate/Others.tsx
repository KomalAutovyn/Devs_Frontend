"use client";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import ATextArea from "@/components/atoms/textArea";
import { useFormData   } from "./Context/FormDataContext";
import Eselect from "@/components/atoms/Eselect";
import AinputDate from "@/components/atoms/dateInput";
import {useState, useEffect } from "react";



export default function page({branch,cityoption,flag}){
  const Designation = [
    {value:"1",label: "Designation1"}, 
    {value:"2",label:"Designation2"}
  ];
  const country = [
    {value:"1",label: "Indian"}, 
    {value:"2",label:"Abroad"}
  ];
  const Status = [
    {value:"1",label:"Status1"},
    {value:"2",label:"Status2"}
  ];
  const Biometric = [
    {value:"1",label:"Biometric1"}, 
    {value:"2",label:"Biometric2"}
  ];
  const Employee_Level = [ 
    {value:"1",label:"beginner"}, 
    {value:"2",label:"Experience"}
  ];
 
  const {formData,setFormData}=useFormData()

  const handleInputChange = (name:any, value:any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };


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



  const formatDate = (dateString:any) => {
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
    <div className="p-2 rounded-lg shadow dark:bg-primary dark:bg-opacity-10 mt-2">
      <div className="flex flex-col md:flex-row mt-1">
        <div className="w-full xl:w-8/12 p-0 md:mr-5 mb-5 md:mb-0">
          <div className="container  front p-2 bg-slate-100">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 xl:col-span-4">
                <Ainput
                  type="text"
                  title="Prev. Company"
                  name="PREVIOUSCOMPANYNAME"
                  max={"100"}
                  value={formData?.PREVIOUSCOMPANYNAME}
                  handleInputChange={handleInputChange}
                  disabled = {flageData}

                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <Ainput
                  type="text"
                  title="High. Quali."
                  name="BASICQUALIFICATION"
                  max={"50"}
                  value={formData?.BASICQUALIFICATION}
                  handleInputChange={handleInputChange}
                  disabled = {flageData}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <Ainput
                  type="text"
                  title="Prev. Exp."
                  name="pre_Exp"
                  max={"100"}
                  value={formData?.pre_Exp}
                  handleInputChange={handleInputChange}
                  disabled = {flageData}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <SelectSearch
                  options={country}
                  title="Nationality"
                  name="CNATIONALITY"
                  handleInputChange={handleInputChange}
                  selectedValue={formData?.CNATIONALITY}
                  disabled = {flageData}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <Eselect
                h={"9"}
                  title="Company City"
                  name="PRECOMPCITY"
                  initialValue={formData?.PRECOMPCITY}
                  option={cityoption}
                  handleInputChange={handleInputChange}
                  disabled = {flageData}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <SelectSearch
                  options={Designation}
                  title="Prev. Designation"
                  name="PREDESIGNATION"
                  handleInputChange={handleInputChange}
                  selectedValue={formData?.PREDESIGNATION}
                  disabled = {flageData}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <Eselect
                h={"9"}
                  title="Branch"
                  handleInputChange={handleInputChange}
                  initialValue={formData?.Acnt_Loc}
                  disabled = {flageData}
                  name="Acnt_Loc"
                option={branch}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <SelectSearch
                  options={Status}
                  title="Employee Status"
                  name="EMP_STATUS"
                  selectedValue={formData.EMP_STATUS}
                  handleInputChange={handleInputChange}
                  disabled = {flageData}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <Ainput
                  title="Username"
                  name="USR_NAME"
                  max={"50"}
                  value={formData?.USR_NAME}
                  disabled = {flageData}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <Ainput
                  title="Application ID"
                  name="APPLICATION_ID"
                  max={"25"}
                  type="text"
                  value={formData?.APPLICATION_ID}
                  disabled = {flageData}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <SelectSearch
                  options={Biometric}
                  title="Biometric ID"
                  name="BIOMETRIC_ID"
                  disabled = {flageData}
                  handleInputChange={handleInputChange}
                  selectedValue={formData?.BIOMETRIC_ID}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <SelectSearch
                  options={Employee_Level}
                  title="Employee Level"
                  name="LEVEL"
                  selectedValue={formData?.LEVEL}
                  disabled = {flageData}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <Ainput
                  title="Extension No"
                  name="EXT_NO"
                  type="text"
                  max={"20"}
                  value={formData?.EXT_NO}
                  disabled = {flageData}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <AinputDate
                  type="date"
                  title="Proposed Retirement Date"
                  name="PROPOSEDRETIRE_DATE"
                  value={formatDate(formData?.PROPOSEDRETIRE_DATE)}
                  disabled = {flageData}
                  handleInputChange={handleInputChange}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full xl:w-4/12">
          <div className="container  front mr-4">
            <div className="grid grid-cols-12 gap-4 bg-slate-100 p-2 px-1 ">
              <div className="col-span-12 xl:col-span-6">
                <Ainput
                  type="text"
                  title="Created By"
                  name="CREATED_BY"
                  max={"20"}
                  value={formData?.CREATED_BY}
                  disabled = {flageData}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 xl:col-span-6  ">
                <AinputDate
                  type="date"
                  title="Created On"
                  name="CREATED_ON"
                  value={formatDate(formData?.CREATED_ON)}
                  disabled = {flageData}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 xl:col-span-6">
                <Ainput
                  type="text"
                  title="Last Modified By"
                  max={"20"}
                  value={formData?.LASTMODI_BY}
                  name="LASTMODI_BY"
                  handleInputChange={handleInputChange}
                  disabled = {flageData}
                />
              </div>
              <div className="col-span-12 xl:col-span-6">
                <AinputDate
                  type="date"
                  title="Last Modified On"
                  value={formatDate(formData?.LASTMODI_ON)}
                  name="LASTMODI_ON"
                  handleInputChange={handleInputChange}
                  disabled = {flageData}
                />
              </div>
               
              <div className="col-span-12 md:col-span-12 mt-1">
                <Ainput
                  type="text"
                  title="Machine Name"
                  name="MACHINE_NAME"
                  max={"100"}
                  value={formData?.MACHINE_NAME}
                  handleInputChange={handleInputChange}
                  disabled = {flageData}
                />
              </div>
              <div className="col-span-12 mt-1">
                <ATextArea className="w-full h-20 dark:bg-primary dark:bg-opacity-10"
                  title="Roles and Responsibility"
                  name="ROLE"
                  max={"50"}
                  value={formData?.ROLE}
                  handleInputChange={handleInputChange}
                  disabled = {flageData}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
