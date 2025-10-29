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
import { useFormData } from "../Context/FormDataContext";
import { EButton } from "@/components/atoms/Ebutton";
import { CheckCheck } from "lucide-react";
import Acheckbox from "@/components/atoms/Checkbox";
import { Checkbox } from "antd";
import AinputDate from "@/components/atoms/dateInput";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";



export default function Page() {


    const convertDateToInputFormat = (dateString) => {
        if (!dateString) return '';

        const [day, month, year] = dateString.split('-'); // Split the date string
        return `${year}-${month}-${day}`; // Return the date in YYYY-MM-DD format
    };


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
    const [file2, setFile2] = useState()
    const [Designation, setDesignation] = useState([])
    const [Department, setDepartment] = useState([])
    const [isLoading, setIsLoading] = useState(false);
    const { formData, setFormData } = useFormData()


    const [windowshow1, setWindowshow1] = useState(false);
    const [windowshow2, setWindowshow2] = useState(false);
    const [windowshow3, setWindowshow3] = useState(false);
    const [sign1, setSign1] = useState("+");
    const [sign2, setSign2] = useState("+");
    const [sign3, setSign3] = useState("+");


    const windowbutton1 = () => {
        setWindowshow1(!windowshow1);
        if (windowshow1 == false) {
            setSign1("-");
        } else {
            setSign1("+");
        }
    };

    const windowbutton2 = () => {
        setWindowshow2(!windowshow2);
        if (windowshow2 == false) {
            setSign2("-");
        } else {
            setSign2("+");
        }
    };
    const windowbutton3 = () => {
        setWindowshow3(!windowshow3);
        if (windowshow3 == false) {
            setSign3("-");
        } else {
            setSign3("+");
        }
    };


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

    const handleFileChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setFile2(file)
            updateDataImage(file, "HOD_Attachment");
        }
    };

    const handleFileChange3 = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setFile2(file)
            updateDataImage(file, "HR_Attachment");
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
                    [arrayKey]: result.data,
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



    const HODSaveData = async () => {
        if (!formData?.HOD_Reason) {
            showSideAlert("Please Enter The Reason", "warning");
            return;
        }
        setIsLoading(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Emp_Exit/saveempexitByHOD`,
                {
                    formData
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,

                    },
                }
            );
            console.log(response, "respo");
            if (response.data.Status == true) {
                Swal.fire({
                    icon: "success",
                    title: "Success!",
                    text: `${response.data.Message}`,
                });
            } else {
                Swal.fire({
                    icon: "info",
                    title: "info!",
                    text: `${response.data.Message}`,
                });
            }
        }
        catch (error) {
            console.log("Error saving data:", error.response?.data || error.message);
        }
        finally{
            setIsLoading(false)
        }
    };
    const HRSaveData = async () => {
        if (!formData?.HR_Reason) {
            showSideAlert("Please Enter The HR_Reason", "warning");
            return;
        }

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Emp_Exit/saveempexitByHR`,
                {
                    formData
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,

                    },
                }
            );
            console.log(response, "HR data save");
            if (response.data.Status == true) {
                Swal.fire({
                    icon: "success",
                    title: "Success!",
                    text: `${response.data.Message}`,
                });
            } else {
                Swal.fire({
                    icon: "info",
                    title: "info!",
                    text: `${response.data.Message}`,
                });
            }
        }
        catch (error) {
            console.log("Error saving data:", error.response?.data || error.message)
        }

    };




    const AssetApi = async () => {
        const url = `${process.env.NEXT_PUBLIC_URL}/asset/AssetViewEmployeeMaster?compcode=${user?.Comp_Code}&EmpCode=${formData?.Emp_Code}`;
        window.open(url, "_blank");
    };


    const CheckClick = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        console.log(value, "check");
    };








    return (
        <div>
            <div className="animate-pulse-1s w-full mt-0 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10">
            <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex">
                            <FaUsers size={34} className="mt-1" title="Payroll" />
                            <MediumTitle text="   HOD Approval" />
                        </div>
                        <div className="flex justify-between gap-x-2">
                            <Button variant={"print"} className="mr-1 mt-1" onClick={() => window.history.back()}>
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
                        <Ainput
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

            <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
                <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
                    <EButton
                        variant={"save"}
                        onClick={windowbutton1}
                        className="mr-2"
                    >
                        {sign1}
                    </EButton>{" "}
                    {""}
                    Employee
                </p>
                {windowshow1 && (
                    <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                        <div className="w-full  p-2">
                            <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                                <div className="col-span-12  md:col-span-6 lg:col-span-6 ">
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
                                    <div className="grid grid-cols-12 gap-2">
                                        <div className="col-span-12 md:col-span-12  lg:col-span-12">
                                            <ATextArea
                                                rows={2}
                                                className="w-full  dark:bg-primary dark:bg-opacity-10"
                                                title="Reason"
                                                name="Emp_Reason"
                                                value={formData?.Emp_Reason}
                                                handleInputChange={handleInputChange}
                                                disabled
                                            />
                                        </div>
                                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                                            <Ainput
                                                title={"Left Date"}
                                                type={"Date"}
                                                handleInputChange={handleInputChange}
                                                name={"Left_Date"}
                                                value={formData?.Left_Date}
                                                redlabel="*"
                                                disabled
                                            />
                                        </div>
                                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                                            <Ainput
                                                title={"Notice Period"}
                                                type={"text"}
                                                handleInputChange={handleInputChange}
                                                name={"Notice_Period"}
                                                value={formData?.Notice_Period}
                                                disabled
                                            />
                                        </div>
                                        <div className="col-span-12  ">
                                            <Ainput
                                                title={"Employee Feedback"}
                                                type={"text"}
                                                handleInputChange={handleInputChange}
                                                name={"Exit_Feedback"}
                                                value={formData?.Exit_Feedback}
                                                disabled
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
                <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
                    <EButton
                        variant={"save"}
                        onClick={windowbutton2}
                        className="mr-2"
                    >
                        {sign2}
                    </EButton>{" "}
                    {""}
                    HOD (Head of Department) Approval
                </p>
                {windowshow2 && (
                    <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                        <div className="w-full  p-2">
                            <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                                <div className="col-span-12  md:col-span-6 lg:col-span-6 ">
                                    <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                                        <label className="flex w-full h-28 sm:h-40 md:h-44 lg:h-56 xl:h-52 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                                            {formData?.HOD_Attachment ? (
                                                formData?.HOD_Attachment.endsWith('.pdf') ? (
                                                    <span className="text-gray-500 dark:text-gray-400 flex items-center">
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
                                                        <span className="-ml-12">View PDF</span>
                                                    </span>
                                                ) : (
                                                    <Image
                                                        width={80}
                                                        height={80}
                                                        src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.HOD_Attachment}`}
                                                        alt="Uploaded"
                                                        className="w-full h-full object-contain rounded-lg"
                                                    />
                                                )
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
                                                    <span className="ml-2">Upload Image or PDF</span>
                                                </span>
                                            )}
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept="image/png, image/jpeg, image/jpg, application/pdf"
                                                onChange={(event) => handleFileChange2(event, 'HOD_Attachment')}
                                                disabled={formData?.Status == "1" ? false : true}
                                            />
                                        </label>

                                        {formData?.HOD_Attachment && (
                                            <div className="mt-2">
                                                {formData?.HOD_Attachment.endsWith('.pdf') ? (
                                                    <FileViewer
                                                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.HOD_Attachment}`}
                                                        celldata={
                                                            <span className="font-medium text-primary dark:text-primary capitalize hover:underline">
                                                                View PDF
                                                            </span>
                                                        }
                                                    />
                                                ) : (
                                                    <FileViewer
                                                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.HOD_Attachment}`}
                                                        celldata={
                                                            <span className="font-medium text-primary dark:text-primary capitalize hover:underline">
                                                                View Image
                                                            </span>
                                                        }
                                                    />
                                                )}
                                            </div>
                                        )}

                                    </div>
                                </div>

                                <div className="col-span-12  md:col-span-6 lg:col-span-6">
                                    <div className="grid grid-cols-12 gap-2">
                                        <div className="col-span-12 md:col-span-12  lg:col-span-12">
                                            <ATextArea
                                                rows={2}
                                                className="w-full  dark:bg-primary dark:bg-opacity-10"
                                                title="HOD Reason"
                                                name="HOD_Reason"
                                                value={formData?.HOD_Reason}
                                                handleInputChange={handleInputChange}
                                                disabled={!formData.flag}
                                            />
                                        </div>
                                        <div className="col-span-12 sm:col-span-6  md:col-span-6 lg:col-span-6">
                                            <Ainput
                                                title={"Left Date"}
                                                type={"date"}
                                                handleInputChange={handleInputChange}
                                                name={"Left_Date"}
                                                value={formData?.Left_Date}
                                                disabled={!formData?.flag}
                                            />
                                        </div>
                                        <div className="col-span-12 sm:col-span-3 sm:mt-6 md:col-span-3 md:mt-6 lg:mt-6 lg:col-span-2">
                                            <Button className="w-full " variant={"update"} onClick={HODSaveData} disabled={!formData.flag} >
                                                Save
                                            </Button>
                                        </div>

                                        <div className="col-span-12 sm:col-span-3 sm:mt-6 md:col-span-3 md:mt-6 lg:mt-6 lg:col-span-2">
                                            <Button className="w-full " variant={"save"} onClick={AssetApi}>
                                                Asset
                                            </Button>
                                        </div>
                                        <div className="col-span-12 md:col-span-12 sm:col-span-6 lg:col-span-6 gap-1 flex">
                                            <Acheckbox label={"NOC (No Objection Certificate)"} name="NOC_HOD" value={formData?.NOC_HOD} handleInputChange={handleInputChange} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
                <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
                    <EButton
                        variant={"save"}
                        onClick={windowbutton3}
                        className="mr-2"
                    >
                        {sign3}
                    </EButton>{" "}
                    {""}
                    HR Process
                </p>
                {windowshow3 && (
                    <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                        <div className="w-full  p-2">
                            <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                                <div className="col-span-12  md:col-span-6 lg:col-span-6">
                                    <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                                        <label className="flex w-full h-28 sm:h-40 md:h-44 lg:h-56 xl:h-52 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                                            {formData?.HR_Attachment ? (
                                                formData?.HR_Attachment.endsWith('.pdf') ? (
                                                    <span className="text-gray-500 dark:text-gray-400 flex items-center">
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
                                                        <span className="ml-2">View PDF</span>
                                                    </span>
                                                ) : (
                                                    <Image
                                                        width={80}
                                                        height={80}
                                                        src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.HR_Attachment}`}
                                                        alt="Uploaded"
                                                        className="w-full h-full object-contain rounded-lg"
                                                    />
                                                )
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
                                                    <span className="-ml-12">Upload Image or PDF</span>
                                                </span>
                                            )}
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept="image/png, image/jpeg, image/jpg, application/pdf"
                                                onChange={(event) => handleFileChange3(event, 'HR_Attachment')}
                                            />
                                        </label>

                                        {formData?.HR_Attachment && (
                                            <div className="mt-2">
                                                {formData?.HR_Attachment.endsWith('.pdf') ? (
                                                    <FileViewer
                                                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.HR_Attachment}`}
                                                        celldata={
                                                            <span className="font-medium text-primary dark:text-primary capitalize hover:underline">
                                                                View PDF
                                                            </span>
                                                        }
                                                    />
                                                ) : (
                                                    <FileViewer
                                                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.HR_Attachment}`}
                                                        celldata={
                                                            <span className="font-medium text-primary dark:text-primary capitalize hover:underline">
                                                                View Image
                                                            </span>
                                                        }
                                                    />
                                                )}
                                            </div>
                                        )}

                                    </div>
                                </div>

                                <div className="col-span-12  md:col-span-6 lg:col-span-6">
                                    <div className="grid grid-cols-12 gap-2">
                                        <div className="col-span-12 md:col-span-12  lg:col-span-12">
                                            <ATextArea
                                                rows={2}
                                                className="w-full  dark:bg-primary dark:bg-opacity-10"
                                                title="HR Reason"
                                                name="HR_Reason"
                                                value={formData?.HR_Reason}
                                                handleInputChange={handleInputChange}
                                                disabled={formData.flag}
                                            />
                                        </div>
                                        <div className="col-span-12 sm:col-span-6  md:col-span-6 lg:col-span-6">
                                            <Ainput
                                                title={" Actual Left Date"}
                                                type={"date"}
                                                handleInputChange={handleInputChange}
                                                name={"Actual_Left_Date"}
                                                value={formData?.Actual_Left_Date}
                                                redlabel="*"
                                                disabled={formData.flag}
                                            />
                                        </div>
                                        <div className="col-span-12 sm:col-span-6  md:col-span-2 mt-6 lg:col-span-2">
                                            <Button className="w-full md:w-auto" variant={"update"} onClick={HRSaveData} disabled={formData.flag}>
                                                Save
                                            </Button>
                                        </div>

                                        <div className="col-span-12 sm:col-span-6  md:col-span-1 mt-6 lg:col-span-1">
                                            <Button className="w-full md:w-auto" variant={"save"} onClick={AssetApi}  >
                                                Asset
                                            </Button>
                                        </div>

                                        <div className="col-span-12 md:col-span-12 sm:col-span-6 lg:col-span-6 gap-1 flex ">
                                            <Acheckbox
                                                label={"NOC (No Objection Certificate)"}
                                                name="NOC_HR" value={formData?.NOC_HR}
                                                handleInputChange={handleInputChange}
                                                disabled={formData.flag}
                                            />
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                )}
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
}



