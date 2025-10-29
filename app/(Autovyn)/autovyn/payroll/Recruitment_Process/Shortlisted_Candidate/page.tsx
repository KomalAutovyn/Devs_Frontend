"use client";
import React, { useEffect, useState } from "react";
import EmpTabs from "./EmpTabs";
import Ainput from "@/components/atoms/Input";
import Image from "next/image";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { HashLoader } from "react-spinners";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog2";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useFormData } from "./Context/FormDataContext";
import { useFormData as useFormData1 }  from "../Context/FormDataContext";
import Eselect from "@/components/atoms/Eselect";
import { useSearchParams  } from "next/navigation";



export default function Home() {



  function showSideAlert(message: any, type: any) {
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


  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const { formData1, setFormData1 } = useFormData1();
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [cityoption, setCityoption] = useState([]);
  const [divisionoption, setDivisionoption] = useState([]);
  const [EMPLOYEEDESIGNATIONoption, setEMPLOYEEDESIGNATIONoption] = useState([]);
  const [Empshiftoption, setEmpshiftoption] = useState([]);
  const [locationnoption, setlocationnoption] = useState([]);
  const [SECTIONoption, setSECTIONoption] = useState([]);
  const [STATEoption, setSTATEoption] = useState([]);
  const [SalRegionoption, setSalRegionoption] = useState([]);



  const GenderOption = [
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
  ];

  const MrOption = [
    { value: "MR.", label: "Mr" },
    { value: "Mrs.", label: "Mrs." },
    { value: "Miss.", label: "Miss." },
    { value: "Dr.", label: "Dr." },
    { value: "Prof.", label: "Prof." },
  ];

  const Type = [
    { value: "Regular", label: "Regular" },
    { value: "Casual", label: "Casual" },
  ];

  const [imageSrc1, setImageSrc1] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const searchParams = useSearchParams();


  
  const flag = searchParams.get('flag'); // Extract the 'flag' parameter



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




  // useEffect(() => {
  //   console.log(flag); // This will log the value of 'flag'
  // }, [flag]); // Dependency array ensures that the effect runs when 'flag' changes


  const v1 = searchParams.get('v1');
  let dataa = '';
  try {

    dataa = atob(v1);
    if (!v1 || v1 == '') {
      dataa = "{}";
    }
  } catch (e) {
    dataa = "{}";
  }
  const decodedParams = JSON.parse(dataa);
  const compcode = decodedParams.comp_code;
  const tran_id = decodedParams.TRAN_ID

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      compcode: compcode,
    }));
  }, [])


  useEffect(() => {
    const fetchData1 = async () => {
      setIsLoading(true);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/interview/findMasters`,
          {},
          {
            headers: {
              compcode: compcode ? compcode : user?.Comp_Code,
            },
          }
        );
        const masters = response.data.data;
        // console.log(masters, "masters");
        setCityoption(masters.CITY);
        setDivisionoption(masters.DIVISION);
        setEMPLOYEEDESIGNATIONoption(masters.EMPLOYEEDESIGNATION);
        setEmpshiftoption(masters.EMP_SHIFT);
        setlocationnoption(masters.LOCATION);
        setSECTIONoption(masters.SECTION);
        setSTATEoption(masters.STATE);
        setSalRegionoption(masters.Sal_Region);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData1();
  }, []);

  const handleFileChange = (event: any) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageFile(file);
        setImageSrc1(e.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImageSrc1(null);
    }
  };

  const handleInputChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const fetchData = async () => {
    // if (!formData.TRAN_ID) {
    //   return;
    // }
    console.log(tran_id, "tran_idtran_id")
    console.log(compcode, "compcodecompcode")
    try {
      setIsLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/getcandidata`,
        {
          tran_id: tran_id ? tran_id : formData1.TRAN_ID,
        },
        {
          headers: {
            compcode: compcode ? compcode : user?.Comp_Code,
          },
        }
      );
      console.log(response, "getcandidata");
      console.log(response.data.images, "insat data images");

      setFormData((prevData) => ({
        ...prevData,
        // ...response.data.data[0],
        ...response.data.intrstatus,
        images: response.data.images || [],
      }));
      setFormData((prevData) => ({
        ...prevData,
        ...response.data.data,
      }));

      // Swal.fire({
      //   icon: "success",
      //   title: "Success",
      //   text: "Data fetched successfully.",
      // });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error fetching data:",
      });
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    console.log(formData.ImgSourseArray, 'arrayyyyyyy')
  }, [formData])

  useEffect(() => {
    fetchData();
  }, [formData.TRAN_ID]);

  const handleEmpUpdate = async () => {
    console.log("FormData before sending:", formData, imageFile);
    if (!formData.TITLE) {
      showSideAlert("TITLE is mandatory. Please fill it out", "warning");
      return;
    }
    if (!formData.EMPFIRSTNAME) {
      showSideAlert("NAME is mandatory. Please fill it out", "warning");
      return;
    }
    if (!formData.LOCATION) {
      showSideAlert("LOCATION is mandatory. Please fill it out", "warning");
      return;
    }
    if (!formData.EMPLOYEEDESIGNATION) {
      showSideAlert("Designation is mandatory. Please fill it out", "warning");
      return;
    }
    if (!formData.Sal_Region) {
      showSideAlert("Region is mandatory. Please fill it out", "warning");
      return;
    }
    setIsLoading(true);
    try {
      const formData2 = new FormData();
      formData2.append("tran_id", formData.TRAN_ID);
      formData2.append("username", user?.name);
      formData2.append("formData", JSON.stringify(formData));

      if (imageFile) {
        formData2.append("ProfileImage", imageFile);
        console.log("Appending ProfileImage:", imageFile);
      }

      if (formData?.ImgSourseArray) {
        formData.ImgSourseArray.forEach((file, index) => {
          if (file) {
            formData2.append([null, "UpdateCV", "AadharCard", "PANCard", "SalarySlip", "ExperienceLetter"][index], file);
            console.log(`Appending file index ${index}:`, file);
          }
        });
      }

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/empupdate`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(response, "empupdate");
      if (response?.data?.title == "error") {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Data is not updated",
        });
      } else {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: "Data updated successfully",
        });
      }

    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error updating data",
      });
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    console.log(formData.images);
  },[formData.images])

  return (
    <div className="w-full">
      <div className={`${isLoading ? "blur-[2px]" : ""}`}>
        <div className="shadow rounded-lg w-full md:w-full dark:bg-primary dark:bg-opacity-10">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                CANDIDATE INFORMATION
              </h1>
              <div className="flex flex-wrap gap-x-2">
                {/* <Button variant={"check"} onClick={()=>{console.log(formData,"formdata1")}}>Update</Button> */}
                <Button variant={"update"} disabled={tran_id && compcode ? true : false} onClick={handleEmpUpdate}>Update</Button>
                <Button size={"default"} variant={"print"} onClick={() => { history.back() }} className="mr-3">back</Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2">
            <div className="col-span-12 xl:col-span-10 flex">
              <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex">
                  <Ainput
                    type="text"
                    name="TRAN_ID"
                    title="CANDIDATE ID"
                    max={"20"}
                    disabled={true}
                    value={formData?.TRAN_ID}
                    handleInputChange={handleInputChange}

                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    h={"9"}
                    title="TITLE"
                    option={MrOption}
                    name={"TITLE"}
                    initialValue={formData?.TITLE}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Ainput
                    type="text"
                    name="EMPFIRSTNAME"
                    max={"150"}
                    title="First Name:"
                    value={formData?.EMPFIRSTNAME}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                    className= "uppercase"

                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Ainput
                    type="text"
                    name="EMPLASTNAME"
                    max={"150"}
                    title="Last Name:"
                    value={formData?.EMPLASTNAME}
                    handleInputChange={handleInputChange}
                    disabled={flageData}
                    className= "uppercase"

                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    h={"9"}
                    title="GENDER"
                    option={GenderOption}
                    name="GENDER"
                    initialValue={formData?.GENDER?.trim() || ''}
                    handleInputChange={handleInputChange}
                    disabled={flageData}

                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    h={"9"}
                    title="Employee Type"
                    option={Type}
                    name={"EMPLOYEETYPE"}
                    initialValue={formData?.EMPLOYEETYPE}
                    handleInputChange={handleInputChange}
                    disabled={flageData}

                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    h={"9"}
                    option={SECTIONoption}
                    name="SECTION"
                    title="SECTION"
                    initialValue={formData?.SECTION}
                    handleInputChange={handleInputChange}
                    disabled={flageData}

                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    h={"9"}
                    title="Location"
                    name="LOCATION"
                    option={locationnoption}
                    initialValue={formData?.LOCATION}
                    handleInputChange={handleInputChange}
                    disabled={flageData}

                  />
                  {/* <SelectSearch
                    title="LOCATION"
                    options={branch}
                    name={"LOCATION"}
                    selectedValue={formData?.LOCATION}
                    handleInputChange={handleInputChange}
                  /> */}
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    h={"9"}
                    title="DESIGNATION"
                    name="EMPLOYEEDESIGNATION"
                    option={EMPLOYEEDESIGNATIONoption}
                    initialValue={formData?.EMPLOYEEDESIGNATION?.toString()}
                    handleInputChange={handleInputChange}
                    disabled={flageData}

                  />

                  {/* <SelectSearch
                    title="DESIGNATION"
                    options={EMPLOYEEDESIGNATIONoption}
                    name={"EMPLOYEEDESIGNATION"}
                    selectedValue={formData?.EMPLOYEEDESIGNATION}
                    handleInputChange={handleInputChange}
                  /> */}
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    h={"9"}
                    option={divisionoption}
                    title="Department"
                    name="DIVISION"
                    initialValue={formData?.DIVISION}
                    handleInputChange={handleInputChange}
                    disabled={flageData}

                  />
                </div>
                <div className="col-span-12 xl:col-span-6 md:col-span-12 md:gap-2">
                  <Eselect
                    h={"9"}
                    option={SalRegionoption}
                    title="REGION"
                    name="Sal_Region"
                    initialValue={formData?.Sal_Region?.toString()}
                    handleInputChange={handleInputChange}
                    disabled={flageData}

                  />
                </div>

              </div>
            </div>
            <div className="col-span-12 xl:col-span-2 mt-3 p-2">
              <label className="flex h-48 items-center bg-white dark:bg-primary dark:bg-opacity-10 justify-center rounded-lg cursor-pointer">
                {imageSrc1 || formData?.images?.[0]?.path || formData?.images?.[0]?.File_Name ? (
                  <Image
                    width={80}
                    height={80}
                    src={
                      imageSrc1 ||
                      (formData?.images?.[0]?.path
                        ? `https://erp.autovyn.com/backend/fetch?filePath=${formData.images[0].path}`
                        : formData?.images?.[0]?.File_Name
                          ? `https://erp.autovyn.com/backend/fetch?filePath=${formData.images[0].File_Name}`
                          : "")
                    }
                    alt="Preview"
                    className="w-full h-full object-fill rounded-lg"
                  disabled={flageData}

                  />
                ) : (
                  <span className="flex flex-col items-center text-gray-500 dark:text-gray-400">
                    <svg
                      className="w-7 h-7 text-gray-800 dark:text-white text-save"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="mt-2 text-primary">Upload Image</span>
                  </span>
                )}
                <input
                  type="file"
                  className="hidden"
                  name="images"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleFileChange}
                  disabled={flageData}

                />
              </label>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 w-full">
          <div className="col-span-12 md:col-span-12 my-2">
            <EmpTabs branch={locationnoption} cityoption={cityoption} STATEoption={STATEoption} flag={flag} />
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-transparent bg-opacity-5">
          <DialogHeader className="text-center items-center">
            {isLoading && <HashLoader />}
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
