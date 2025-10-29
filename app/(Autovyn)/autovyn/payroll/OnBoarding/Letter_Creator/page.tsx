"use client"
import React, { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import Swal from "sweetalert2";
import axios from "axios";

import AInput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import ATextArea from "@/components/atoms/textArea";
import Eselect from "@/components/atoms/Eselect";
import html2pdf from "html2pdf.js";
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

const scheduledoption = [
  { label: "Yes", value: 1 },
  { label: "No", value: 0 },
];

const dateoption = [
  { label: "dob", value: 1 },
  { label: "doa", value: 2 },
];

const LetterCreator = () => {
  const user = useCurrentUser();
  const componentRef = useRef();
  const [formData, setFormData] = useState({
    TEMPLATE_NAME: " ",
    CONTENT: "",
    KEYWORDS: " ",
    // SEND_DATE: " ",
    // SCHEDULED: " ",
  });

  const [fetchdata, setFetchdata] = useState({
    TEMPLATENAME: "",
    SRNO: "",
  });
  const [existingTemplateName, setExistingTemplateName] = useState([]);
  const [employeedata, setEmployeedata] = useState([]);
  const [SelectEmployeedata, setSelectEmployeedata] = useState({});
  const [company, setCompany] = useState({});
  const [generatedLetter, setGeneratedLetter] = useState("");
  const [compLogo, setCompLogo] = useState(null)
  const [MarutiLogo, setMarutiLogo] = useState(null)

  useEffect(() => {
    fetchCompLogoAndMarutiLogo();
  }, []);


  const fetchCompLogoAndMarutiLogo = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getMarutiLogoAndCompLogo`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(result, "fetchCompLogoAndMarutiLogo");
      setCompLogo(result.data.complogo)
      setMarutiLogo(result.data.MarutilogoImg)

    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };


  useEffect(() => {
    printapi()
  }, [])
  const printapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/PrintHeader`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      setCompany(result.data.company[0]);
      console.log(result, "print")
      // setDemocarfatch(result.data.DemoCarFetch[0]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };


  const empdataapi = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/template/empdata`,
        { empcode: fetchdata.SRNO || '0003' },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(response.data.data[0], "response")
      setSelectEmployeedata(response.data.data[0])
    } catch (error) {
      console.error("Error fetching existing templates:", error);
    }
  };


  useEffect(() => {
    // Call the API function when component mounts
    empdataapi();
  }, []); // Empty dependency array means this effect runs only once, on mount

  useEffect(() => {
    empdataapi();
  }, [fetchdata.SRNO]);

  useEffect(() => {
    generateLetter();
    // findKeyValue()


    // findkey()
  }, [formData.CONTENT, formData.KEYWORDS, SelectEmployeedata, formData.TEMPLATE_NAME]);

  useEffect(() => {
    fetchemployeedata();
    fetchExistingTemplateName();
  }, []);






  const generateLetter = () => {
    let content = formData.CONTENT;
    const placeholderArray = formData.KEYWORDS.split(",");
    const placeholdersMap = {};
    placeholderArray.forEach((placeholder) => {
      const [key, value] = placeholder.split(":");
      if (key && value) {
        placeholdersMap[key.trim()] = value.trim();
      }
    });

    const specificPlaceholders = { ...SelectEmployeedata, COMPNAME: company?.Comp_Name, TODAYDATE: new Date().toLocaleDateString() };
    const keysString = Object.keys(specificPlaceholders).join(', ');
    setFormData((prevData) => ({
      ...prevData,
      KEYWORDS: keysString,
    }));
    //   TODAYDATE: new Date().toLocaleDateString(),
    //   EMPNAME: SelectEmployeedata?.EMAPNAME || "Employee Name",  
    //   EMPADDRESSP: SelectEmployeedata?.PERMANENTADDRESS1 || "Employee Address",
    //   EMPADDRESSC: SelectEmployeedata?.CURRENTADDRESS1 || "Employee Address",
    //   EMPDESIGNATION: SelectEmployeedata?.EMPLOYEEDESIGNATION || "Employee Designation",
    //   EMPCODE: SelectEmployeedata?.EMPCODE || "Employee Code",
    //   EMPMOB: SelectEmployeedata?.MOBILE_NO || "Mobile No.",
    //   EMPJOINDATE: SelectEmployeedata?.CURRENTJOINDATE || "Employee Join Date",
    //   EMPLASTDATE: SelectEmployeedata?.LASTWOR_DATE || "Employee Last Date",
    //   EMPDEPARTMENT: SelectEmployeedata?.EmpDepartmentName || "Employee DepartmentName",
    //   EMPPANNO: SelectEmployeedata?.PANNO || "",
    //   EMPDOB: SelectEmployeedata?.DOB || "",
    //   EMPGENDER: SelectEmployeedata?.GENDER || "",
    //   EMPFATHERNAME: SelectEmployeedata?.FATHERNAME || "",
    //   EMPEMAIL: SelectEmployeedata?.CORPORATEMAILID || "",
    //   EMPMONTHLYCTC: SelectEmployeedata?.MONTHLY_CTC?.toFixed(2) || "",
    //   EMPANNUALCTC: SelectEmployeedata?.ANNUAL_CTC?.toFixed(2) || "",
    //   EMPBRANCH: SelectEmployeedata?.BRANCH || "",
    //   COMPNAME: company?.Comp_Name || "",
    // };

    Object.assign(placeholdersMap, specificPlaceholders);
    Object.keys(placeholdersMap).forEach((key) => {
      const regex = new RegExp(`\\b${key}\\b`, "gi");
      content = content.replace(regex, placeholdersMap[key]);
    });


    setGeneratedLetter(content);
  };


  const handleSelectChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setFetchdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));


  };


  const refresh = () => {
    setFormData({
      TEMPLATE_NAME: " ",
      CONTENT: "",
      KEYWORDS: " ",
      // SEND_DATE: " ",
      // SCHEDULED: " ",
    });
    setFetchdata({
      TEMPLATENAME: "",
      SRNO: "",
    });
    setShowCompanyInfo(false);
  };




  const save = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/template/insertData`,
        {
          Created_by: user?.name,
          Template: formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      if (response.status === 200) {
        console.log("Data sent");
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Template saved successfully.",
        });
      } else {
        console.error("data not send", response.statusText);
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to save template.",
        });
      }
    } catch (error) {
      console.error("Error", error);
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Please fill the inputs.",
      });
    }
  };



  const update = async () => {
    console.log(fetchdata, "fetchdata")
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/template/updateData`,
        {
          TemplateId: fetchdata.TEMPLATENAME, // Assuming formData contains an 'id' field to identify the record
          Created_by: user?.name,
          Template: formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(response, "rrrr")
      if (response.status === 200) {
        console.log("Data updated");
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Template updated successfully.",
        });
      } else {
        console.error("Data not updated", response.statusText);
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to update template.",
        });
      }
    } catch (error) {
      console.error("Error", error);
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "An error occurred while updating the template.",
      });
    }
  };


  const fetchExistingTemplateName = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/template/FindTemplate`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(response, "response")
      if (response.status === 200) {
        setExistingTemplateName(response.data.data.Template);
      } else {
        console.error("Unexpected status code:", response.status);
      }
    } catch (error) {
      console.error("Error fetching existing templates:", error);
    }
  };

  const fetchemployeedata = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/All`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      setEmployeedata(response.data.data);
      // console.log(response.data.data, "response");
    } catch (error) {
      console.error("Error fetching existing templates:", error);
    }
  };

  useEffect(() => {
    if (fetchdata?.TEMPLATENAME) {
      fetchTemplateContent()
      setShowCompanyInfo(true);
    }
  }, [fetchdata.TEMPLATENAME])

  const fetchTemplateContent = async () => {
    if (fetchdata.TEMPLATENAME == "" && fetchdata.SRNO == "") {
      Swal.fire({
        icon: "warning",
        title: "Please Select",
        text: "Please Select Empdata Name and Template.",
      });
    } else {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/template/FindTemplateContent`,
          {
            SRNO: fetchdata.SRNO,
            value: fetchdata.TEMPLATENAME,
          },
          {
            headers: {
              compcode: user?.Comp_Code, name: user?.name,
            },
          }
        );
        if (response.status === 200) {
          const templateData = response.data.data.Template[0];
          setFormData((prevFormData) => ({
            ...prevFormData,
            TEMPLATE_NAME: templateData?.Label,
            CONTENT: templateData.CONTENT,
            KEYWORDS: templateData.KEYWORDS,
            // SEND_DATE: templateData.SEND_DATE,
            // SCHEDULED: templateData,
          }));
        } else {
          console.error("Unexpected status code:", response.status);
        }
      } catch (error) {
        console.error("Error fetching template content:", error);
      }
    }
  };

  const [showCompanyInfo, setShowCompanyInfo] = useState(false);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => setShowCompanyInfo(true)

  });












  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-6">
        <div className="mr-2">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 w-full">
          <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="flex">
                <FaUsers size={34} className="mt-1" title="Payroll" />
                <MediumTitle text="Template Creator" />
              </div>
              <div className="flex flex-wrap">
                <Button disabled={fetchdata.TEMPLATENAME} variant={"save"} onClick={save}>Save</Button>
                <Button disabled={!fetchdata.TEMPLATENAME} className="ml-1" variant={"update"} onClick={update}>Update</Button>

                <Button className="ml-1" variant={"print"} onClick={() => {
                  history.back()
                }} >Back</Button>
              </div>
            </div>
          </div>
          <div className="col-span-12 dark:bg-primary dark:bg-opacity-10">
            <div className="w-full shadow rounded-lg">
              <form className="pl-4 pr-4">
                <div className="flex gap-2 justify-between w-full">
                  <div className="uppercase w-full">
                    <Eselect
                      name={"SRNO"}
                      title={"employee data"}
                      option={employeedata ? employeedata : []}
                      initialValue={fetchdata.SRNO}
                      handleInputChange={handleSelectChange}
                    />
                  </div>
                </div>
                <div className="flex gap-2 justify-between w-full">
                  <div className="uppercase w-1/2">
                    <AInput
                      title="template name"
                      type="text"
                      handleInputChange={handleSelectChange}
                      name="TEMPLATE_NAME"
                      value={formData.TEMPLATE_NAME}
                    />
                  </div>
                  <div className="uppercase w-1/2">
                    <SelectSearch
                      title={"Templates"}
                      name={"TEMPLATENAME"}
                      options={existingTemplateName}
                      handleInputChange={handleSelectChange}
                    />
                  </div>
                </div>
                {/* <div className="flex gap-2 justify-between w-full">
                  <div className="uppercase w-1/2">
                    <SelectSearch
                      title={"Date"}
                      options={dateoption}
                      handleInputChange={handleSelectChange}
                      name={"SEND_DATE"}
                      selectedValue={formData.SEND_DATE}
                    />
                  </div>
                  <div className="uppercase w-1/2">
                    <SelectSearch
                      title={"Scheduled"}
                      options={scheduledoption}
                      handleInputChange={handleSelectChange}
                      name={"SCHEDULED"}
                      selectedValue={formData.SCHEDULED}
                    />
                  </div>
                </div> */}
                <div className="uppercase">
                  <label
                    htmlFor="CONTENT"
                    className="block uppercase text-[12px] font-bold mb-1"
                  >
                    Letter Content:
                  </label>
                  <ATextArea
                    rows={18}
                    name={"CONTENT"}
                    handleInputChange={handleSelectChange}
                    value={formData.CONTENT}
                    className="border-0 px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                  />
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-12 xl:col-span-6">
        <div className="">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 w-full">
            <div className="flex flex-col sm:flex-row items-center justify-between py-2">
              <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                Generated Letter
              </h1>
              <div className=" ">
              
                <Button className="ml-1" variant={"print"} onClick={handlePrint} >Print</Button>
                <Button className="ml-1" variant={"update"} onClick={refresh} >Refresh</Button>
              </div>
            </div>
          </div>
          <div className="col-span-12 dark:bg-primary dark:bg-opacity-10">
            <div className="mb-2 p-2 uppercase">
              <label
                htmlFor="KEYWORDS"
                className="block uppercase text-xs font-bold mb-1"
              >
                Example (Title:Mr/Mrs, Name:Himanshu, ...):
              </label>
              <ATextArea
                rows={2}
                name={"KEYWORDS"}
                handleInputChange={handleSelectChange}
                value={formData.KEYWORDS}
                className=" px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
              />
            </div>
            <div ref={componentRef} id="generatedLetter" className="break-words font-sans ml-2 mr-2"
              style={{
                padding: "10px",
                fontSize: "14px",
                lineHeight: "1.5",
                overflowY: "auto",
                whiteSpace: "pre-wrap",
              }}
            >
             {showCompanyInfo && (
                <>

                  <div className="grid grid-cols-12 mt-2">
                    <div className="col-span-12 p-2">
                      <div className="grid grid-cols-12">
                        <div className="col-span-4 flex items-center">
                          <Image
                            src={compLogo || "/logo.png"}
                            alt="company logo"
                            className="object-contain"
                            width={80} // Increased the width
                            height={60} // Increased the height
                          />
                        </div>

                        <div className="col-span-4 flex flex-col items-center justify-center text-center">
                          <h2 className="font-bold text-lg">{company?.Comp_Name || ""}</h2>
                          <p>{company?.Godw_Add1}</p>
                          <p>{company?.Godw_Add2}</p>
                        </div>

                        <div className="col-span-4 flex justify-end">
                          <div className="h-full w-30 flex"> {/* Increased the width */}
                            <Image
                              src={MarutiLogo || "/maruti.png"}
                              alt="company logo"
                              className="object-contain"
                              width={180} // Increased the width
                              height={120} // Increased the height
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <hr className="mt-2 col-span-12 " />
                  </div>

                </>
              )}
              <div dangerouslySetInnerHTML={{ __html: generatedLetter }} className="mt-8" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default LetterCreator;
