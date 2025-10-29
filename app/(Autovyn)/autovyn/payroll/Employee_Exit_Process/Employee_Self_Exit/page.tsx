"use client"
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import ATextArea from "@/components/atoms/textArea";
import FileViewer from "@/components/atoms/Fileviewer";
import { toast } from "@/components/ui/use-toast";
import Image from "next/image";
import Eselect from "@/components/atoms/Eselect";
import AinputDate from "@/components/atoms/dateInput";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";



export default function Page() {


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
    const [file1, setFile1] = useState()
    const [Designation, setDesignation] = useState([])
    const [Department, setDepartment] = useState([])
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        Emp_Name: "",
        Emp_Code: "",
        Email: "",
        Mobile_no: "",
        Designation: "",
        Department: "",
        Address: "",
        Joining_Date: "",
        Left_Date: "",
        Exit_Feedback: "",
        Exit_FeedBack: "",
        Notice_Period: "",
        Emp_Reason: "",
        Emp_Attachment: "",
        HOD_Reason: "",
        HOD_Attachment: "",
        HR_Reason: "",
        HR_Attachment: "",
        Loc_Code: user?.branch || "",
        Create_by: user?.name,

    })

    const handleInputChange = (name: any, value: any) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setFile1(file)
            updateDataImage(file, "Emp_Attachment");
        }
    };

    const updateDataImage = async (file: File, arrayKey: string) => {
        if (!file) {
            toast({
                title: "Select Image To Upload",
                variant: "destructive",
            });
            return;
        }

        try {
            const formData2 = new FormData();
            formData2.append("name", user?.name || '');
            formData2.append("Image", file);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
                formData2,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email,
                    },
                }
            );

            console.log(result, "result");
            if (result.data) {
                setFormData((prevData) => ({
                    ...prevData,
                    Emp_Attachment: result.data,
                }));

                toast({
                    title: "Document Uploaded Successfully",
                    variant: "default",
                });
            }
        } catch (error) {
            toast({
                title: `${error.response?.data.Message || 'Upload failed'}`,
                variant: "destructive",
            });
            console.error("Error uploading image:", error);
        }
    };


    useEffect(() => {
        findmsater()
        getData()
    }, [])

    const findmsater = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Emp_Exit/findMasters`,
                {
                    Loc_Code: user?.branch 
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );

            console.log(response, "findMasters");
            setDesignation(response.data.data.EMPLOYEEDESIGNATION)
            setDepartment(response.data.data.DIVISION)
        }

        catch (error) {
            console.log("Error saving data:", error.response?.data || error.message);

        }

    };

    const getData = async () => {
        console.log(formData, "getData");
        setIsLoading(true)

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Emp_Exit/getempdata`,
                {
                    Emp_code: user?.EMPCODE
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(response, "getempdata");
            const locCodeValue = user?.branch;
            const result = { ...response.data.Result, Loc_Code: locCodeValue };
            setFormData(result)
        }
        catch (error) {
            console.log("Error saving data:", error.response?.data || error.message);
        } finally {
            setIsLoading(false)
        }
    };



    const SaveData = async () => {
        console.log("Form Data:", formData);
    
        if (!formData.Left_Date) {
            showSideAlert("Please Enter The Last Date", "warning");
            return;
        }
    
        setIsLoading(true);
    
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Emp_Exit/saveempexit`,
                formData,  // ✅ send directly instead of { formData }
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
    
            console.log("Response:", response);
    
            if (response.data.Status === false) {
                Swal.fire({
                    icon: "info",
                    title: "Info!",
                    text: response.data.Message,
                });
            } else {
                Swal.fire({
                    icon: "success",
                    title: "Success!",
                    text: response.data.Message,
                });
            }
        } catch (error) {
            console.error("Error saving data:", error.response?.data || error.message);
            Swal.fire({
                icon: "error",
                title: "Error!",
                text: error.response?.data?.Message || "Something went wrong!",
            });
        } finally {
            setIsLoading(false); // ✅ only here
        }
    };
    





    return (
        <div>
            <div className="animate-pulse-1s w-full mt-0 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10">
            <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex">
                <FaUsers size={34} title="Payroll" className="mt-1" />
                <MediumTitle text={"Employee Exit Process"} />
              </div>
              <div className="flex justify-between gap-x-2">


                <Button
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

                <div className="grid grid-cols-12   gap-2   p-2">
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Employee Code"}
                            type="text"
                            handleInputChange={handleInputChange}
                            name={"Emp_Code"}
                            value={formData?.Emp_Code}
                            disabled
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Employee Name"}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name={"Emp_Name"}
                            value={formData?.Emp_Name}
                            disabled
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Email"}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name={"Email"}
                            value={formData?.Email}
                            disabled
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Mobile No"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"Mobile_no"}
                            value={formData?.Mobile_no}
                            disabled
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={"9"}
                            title={"Designation"}
                            handleInputChange={handleInputChange}
                            name={"Designation"}
                            option={Designation}
                            initialValue={formData?.Designation}
                            disabled
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={"9"}
                            title={"Department"}
                            handleInputChange={handleInputChange}
                            name={"Department"}
                            option={Department}
                            initialValue={formData?.Department}
                            disabled
                        />
                    </div>


                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Address"}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name={"Address"}
                            value={formData?.Address}
                            disabled
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <AinputDate
                            title={"Joining Date"}
                            type={"date"}
                            handleInputChange={handleInputChange}
                            name={"Joining_Date"}
                            value={formData?.Joining_Date}
                            disabled
                        />
                    </div>
                </div>

            </div>



            <div className="grid grid-cols-12 gap-2 mt-1 animate-pulse-1s w-full   p-2 shadow rounded-md  dark:bg-primary dark:bg-opacity-10">
                <div className="col-span-12 md:col-span-6 lg:col-span-6">
                    <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                        <label className="flex w-full h-28 sm:h-40 md:h-44 lg:h-56 xl:h-52 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                            {formData?.Emp_Attachment ? (
                                <>
                                    {formData?.Emp_Attachment?.endsWith('.pdf') ? (
                                        <span className="text-gray-500 dark:text-gray-400">
                                            <svg
                                                className="w-6 h-6 text-gray-800 dark:text-white"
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
                                            <span className="ml-[-30px]">View PDF</span>
                                        </span>
                                    ) : (
                                        <Image
                                            width={80}
                                            height={80}
                                            src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Emp_Attachment}`}
                                            alt="Uploaded"
                                            className="w-full h-full object-contain rounded-lg"
                                        />
                                    )}
                                </>
                            ) : (
                                <span className="text-gray-500 dark:text-gray-400">
                                    <svg
                                        className="w-6 h-6 text-gray-800 dark:text-white"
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
                                    <span className="ml-[-30px]">Upload Image or PDF</span>
                                </span>
                            )}
                            <input
                                type="file"
                                className="hidden"
                                accept="image/png, image/jpeg, image/jpg, application/pdf"
                                onChange={(event) => handleFileChange(event, 'Emp_Attachment')}
                            />
                        </label>

                        {/* FileViewer for both Image and PDF */}
                        {formData?.Emp_Attachment && (
                            <div className="mt-2">
                                {formData?.Emp_Attachment?.endsWith('.pdf') ? (
                                    <FileViewer
                                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Emp_Attachment}`}
                                        celldata={<span className="font-medium text-primary dark:text-primary capitalize hover:underline">View PDF</span>}
                                    />
                                ) : (
                                    <FileViewer
                                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Emp_Attachment}`}
                                        celldata={<span className="font-medium text-primary dark:text-primary capitalize hover:underline">View Image</span>}
                                    />
                                )}
                            </div>
                        )}
                    </div>
                </div>



                <div className="col-span-12  md:col-span-6 lg:col-span-6">
                    <div className="grid grid-cols-12 gap-1">
                        <div className="col-span-12 md:col-span-12  lg:col-span-12">
                            <ATextArea
                                rows={2}
                                className="w-full  dark:bg-primary dark:bg-opacity-10"
                                title="Reason"
                                name="Emp_Reason"
                                value={formData.Emp_Reason}
                                handleInputChange={handleInputChange}
                            />
                        </div>
                        <div className="col-span-12 sm:col-span-2 md:col-span-6 lg:col-span-6">
                            <Ainput
                                title={"Left Date"}
                                type={"date"}
                                handleInputChange={handleInputChange}
                                name={"Left_Date"}
                                value={formData?.Left_Date}
                                redlabel="*"
                            />
                        </div>
                       
                        <div className="col-span-12 sm:col-span-10 md:col-span-6 lg:col-span-6">
                            <Ainput
                                title={"Exit Feedback"}
                                type={"text"}
                                handleInputChange={handleInputChange}
                                name={"Exit_Feedback"}
                                value={formData?.Exit_Feedback}

                            />
                        </div>
                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                title={"Notice Period"}
                                type={"text"}
                                handleInputChange={handleInputChange}
                                name={"Notice_Period"}
                                value={formData?.Notice_Period}

                            />
                        </div>
                        <div className="col-span-12 md:col-span-6  lg:col-span-6 mt-6">
                            <Button className="w-full md:w-auto" variant={"update"} onClick={SaveData} >
                                Save
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
}

