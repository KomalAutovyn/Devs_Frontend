"use client"
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import DataTable from "@/components/Templates/reactTable";
import ATextArea from "@/components/atoms/textArea";
import Image from "next/image";
import { toast } from "@/components/ui/use-toast";
import { FaUsers } from "react-icons/fa";





export default function EmpLocTranshfr() {
    const user = useCurrentUser();

    const formatDate = (date: any) => {
        if (!date) return '';
        const formattedDate = new Date(date).toLocaleString('en-GB', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        });

        return formattedDate.replace(/[/]/g, '-').replace(',', '');
    };
    const formatDate1 = (date: any) => date ? new Date(date).toLocaleDateString('en-GB').replace(/\//g, '-') : '';


    const columns = [
        { Header: "SRNO", accessor: "UTD", Cell: (row: any) => row.row.index + 1, },
        { Header: "Module Name", accessor: "module_name", },
        { Header: "PlateForm", accessor: "platform", },
        { Header: "Release Date", accessor: "release_date", Cell: ({ value }) => formatDate1(value) },

    ];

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




    const [table, setTable] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const [saveDisabled, setSaveDisabled] = useState(false)
    const [UpDateDisabled, setUpDateDisabled] = useState(true)



    const [Formdata, setFormData] = useState({
        ID: "",
        ModuleName: '',
        PlateForm: "",
        Release_Date: "",
        Details: "",
        solution: "",
        benefit: "",
        ImgSourseArray: "",
        CreatedBy: user?.name
    })

    const PlateForm = [
        // { value: "Erp", label: "Erp" },
        { value: "Web", label: "Web" },
        { value: "Mobile", label: "Mobile" }
    ];

    const handleFileChange = async (event: any, index: any, arrayKey: any) => {
        const file = event.target.files[0];
        if (file) {
            await updateDataImage(file, index, arrayKey);
        }
    };




    const updateDataImage = async (file: any, index: any, arrayKey: any) => {
        if (!file) {
            toast({
                title: "Select Image To Upload",
                variant: "destructive",
            });
            return;
        }

        try {
            const formData2 = new FormData();
            formData2.append("name", user?.name);
            formData2.append("Image", file);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
                formData2,
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                        token: user?.email,
                    },
                }
            );

            setFormData((prev) => {
                // Initialize the array if it's undefined
                const updatedArray = [...(prev[arrayKey] || [])];
                updatedArray[index] = result.data;
                return { ...prev, [arrayKey]: updatedArray };
            });

            toast({
                title: `Document Uploaded Successfully`,
                variant: "default",
            });
        } catch (error) {
            toast({
                title: `${error.response?.data.Message || 'Upload failed'}`,
                variant: "destructive",
            });
            console.error("Error uploading image:", error);
        }
    };


    const DataSave = async () => {
        if (!Formdata?.ModuleName) {
            showSideAlert("Please Enter a Module Name", "warning");
            return;
        }

        if (!Formdata?.PlateForm) {
            showSideAlert("Please Select a PlateForm", "warning");
            return;
        }

        if (!Formdata?.Release_Date) {
            showSideAlert("Please Select a Release_Date", "warning");
            return;
        }
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/ReleaseSave`,
                Formdata,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Release Data Saved Successfully',
            });
            setFormData({
                ModuleName: '',
                PlateForm: "",
                Release_Date: "",
                Details: "",
                solution: "",
                benefit: "",
                ImgSourseArray: "",
                CreatedBy: user?.name
            })
            showapi();

        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };



    const ReleaseUpdate = async () => {
        if (!Formdata?.ModuleName) {
            showSideAlert("Please Enter a Module Name", "warning");
            return;
        }

        if (!Formdata?.PlateForm) {
            showSideAlert("Please Select a PlateForm", "warning");
            return;
        }

        if (!Formdata?.Release_Date) {
            showSideAlert("Please Select a Release_Date", "warning");
            return;
        }
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/ReleaseUpdate`,
                Formdata,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Release Data Update Successfully',
            });
            setSaveDisabled(false);
            setUpDateDisabled(true);
            setFormData({
                ModuleName: '',
                PlateForm: "",
                Release_Date: "",
                Details: "",
                solution: "",
                benefit: "",
                ImgSourseArray: "",
                CreatedBy: user?.name
            })
            showapi();

        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        showapi();
    }, []);

    const showapi = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/ReleaseView`,
                {},
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            console.log(result, "result")
            setTable(result.data)
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };





    const handleInputChange = (name: string, value: string) => {
        // Define fields that have a 150-character limit
        const charLimitFields = ["Details", "solution", "benefit"];

        // If the field has a limit and value exceeds it, truncate and show warning
        if (charLimitFields.includes(name) && value.length > 150) {
            value = value.substring(0, 150); // Trim to 150 chars
            showSideAlert(`Maximum 150 characters allowed for ${name}`, "warning");
        }

        // Update state
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    const handleRowDoubleClick = (rowData: any) => {
        console.log(rowData, "rowData");
        setFormData({
            ID: rowData?.id, // ✅ Add this line
            ModuleName: rowData?.module_name,
            PlateForm: rowData?.platform,
            Details: rowData?.description,
            solution: rowData?.solution,
            benefit: rowData?.benefit,
            Release_Date: rowData.release_date ? new Date(rowData.release_date).toISOString().split('T')[0] : "",
            ImgSourseArray: rowData?.ImgSourseArray || [],
            CreatedBy: user?.name
        });
        setSaveDisabled(true)
        setUpDateDisabled(false)
    };





    return (
        <div className="p-1">
            <div className="w-full mt-2 p-1">
                <div className="grid grid-cols-1 lg:grid-cols-12 mt-2 gap-2">
                    {/* Left Panel */}
                    <div className="col-span-1 shadow-signUp rounded-b lg:col-span-5 dark:bg-primary/10">

                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div className="px-1 flex items-center font-semibold text-base lg:text-xl text-pretty uppercase">
      <FaUsers  className=" mr-2 text-gray-700 dark:text-gray-300" />
      Release Note
    </div>
    <div>
      <Button
        variant={"save"}
        onClick={DataSave}
        className="mr-3"
        disabled={saveDisabled}
      >
        Save
      </Button>
      <Button
        variant={"update"}
        onClick={ReleaseUpdate}
        className="mr-3"
        disabled={UpDateDisabled}
      >
        Update
      </Button>
      <Button  variant={"print"} onClick={() => { history.back(); }}>
        back
      </Button>
    </div>
  </div>
</div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3  dark:bg-opacity-10">


                            <div className="col-span-12">
                                <Ainput
                                    title="Module Name"
                                    type="text"
                                    handleInputChange={handleInputChange}
                                    name="ModuleName"
                                    value={Formdata?.ModuleName}

                                />
                            </div>

                            <div className="col-span-12 md:col-span-6">
                                <SelectSearch
                                    title="PlatForm"
                                    handleInputChange={handleInputChange}
                                    name="PlateForm"
                                    options={PlateForm}
                                    selectedValue={Formdata?.PlateForm}
                                    className="text-xs"

                                />
                            </div>



                            <div className="col-span-12 md:col-span-6">
                                <Ainput
                                    title="Release Date"
                                    type="date"
                                    handleInputChange={handleInputChange}
                                    name="Release_Date"
                                    value={Formdata?.Release_Date}

                                />
                            </div>

                            <div className="col-span-12 md:col-span-12">
                                <ATextArea
                                    title="Problem"
                                    name="Details"
                                    handleInputChange={handleInputChange}
                                    value={Formdata?.Details}
                                    rows={2}
                                />
                                <div className="text-right text-xs text-gray-500">
                                    {Formdata?.Details?.length || 0}/150
                                </div>
                            </div>

                            <div className="col-span-12 md:col-span-12">
                                <ATextArea
                                    title="Solution"
                                    name="solution"
                                    handleInputChange={handleInputChange}
                                    value={Formdata?.solution}
                                    rows={2}
                                />
                                <div className="text-right text-xs text-gray-500">
                                    {Formdata?.solution?.length || 0}/150
                                </div>
                            </div>

                            <div className="col-span-12 md:col-span-12">
                                <ATextArea
                                    title="Benefit"
                                    name="benefit"
                                    handleInputChange={handleInputChange}
                                    value={Formdata?.benefit}
                                    rows={2}
                                />
                                <div className="text-right text-xs text-gray-500">
                                    {Formdata?.benefit?.length || 0}/150
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-1 lg:col-span-7 shadow-signUp  px-1 rounded-lg dark:bg-primary dark:bg-opacity-10">
                        <div className="w-full text-center overflow-x-auto">
                            <DataTable
                                columns={columns}
                                data={table}
                                onRowDoubleClick={handleRowDoubleClick}
                                filterPosition="FilterData"
                                numericFilterColumns={[]}
                            />
                        </div>
                    </div>



                </div>
                <div className="grid grid-cols-12 pt-4 gap-x-5">
                    {[...Array(3)].map((_, index) => (
                        <div
                            key={index}
                            className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-4"
                        >
                            <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex">
                                <label className="flex w-full h-32 sm:h-40 md:h-44 lg:h-56 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                                    {Formdata?.ImgSourseArray?.[index] ? (
                                        <Image
                                            width={80}
                                            height={80}
                                            src={`https://erp.autovyn.com/backend/fetch?filePath=${Formdata?.ImgSourseArray[index]}`}
                                            alt={`Uploaded`}
                                            className="w-full h-full object-fill rounded-lg"
                                        />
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
                                            <span className="ml-[-30px]">Upload Image</span>
                                        </span>
                                    )}
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept="image/png, image/jpeg, image/jpg"
                                        onChange={(event) => handleFileChange(event, index, 'ImgSourseArray')}
                                    />
                                </label>
                            </div>
                        </div>
                    ))}
                </div>


                <HashloaderComponent isLoading={isLoading} />
            </div>
        </div>

    )
}









