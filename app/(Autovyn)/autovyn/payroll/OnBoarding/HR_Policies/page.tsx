"use client";
import React, { useEffect, useState } from 'react'
import { Button } from "@/components/ui/button";
import Ainput from '@/components/atoms/Input';
import FileViewer from '@/components/atoms/FileviewerBank';
import Image from 'next/image';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import Swal from 'sweetalert2';
import HashloaderComponent from '@/components/Templates/hashloader';
import DataTable from '@/components/Templates/reactTable';
import { MdDelete } from 'react-icons/md';
import { BsFillFileEarmarkImageFill } from 'react-icons/bs';
import { FaFilePdf, FaUsers } from 'react-icons/fa';

export default function page() {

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
    const [tabledata, setTabledata] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [imageFileName, setImageFileName] = useState<string | null>(null);
    const [formData, setformData] = useState({
        Doc_Name: "",
        Doc_Image: null as File | null,
        SRNO: null as number | null,
        tran_id: null as number | null,
    });

    const columns = [
        { Header: "SR No.", accessor: (row, i) => i + 1 },
        { Header: "DOCUMENT NAME", accessor: "File_Name" },
        { Header: "DATE", accessor: "Upload_Date" },
        {
            Header: "IMAGE",
            Cell: ({ row }: { row: any }) => {
                const { path, File_Name } = row.original;
                const filePath = path && File_Name ? `${path}/${File_Name}` : null;
                const publicUrl = filePath ? `https://erp.autovyn.com/backend/fetch?filePath=${filePath}` : null;
                const isPDF = File_Name?.toLowerCase().endsWith(".pdf");

                return publicUrl ? (
                    <div className="flex items-center space-x-2">
                        {isPDF ? (
                            <a
                                href={publicUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="View PDF"
                                className="text-red-600"
                            >
                                <FaFilePdf className="w-14 h-6 object-cover" />
                            </a>
                        ) : (
                            <img
                                src={publicUrl}
                                alt="Uploaded"
                                className="w-14 h-8 object-cover"
                            />
                        )}
                        <FileViewer fileLink={publicUrl} />
                    </div>
                ) : null;
            },
        },
        {
            Header: "DELETE",
            accessor: "delete",
            Cell: ({ row }: { row: any }) => (
                <MdDelete
                    className="text-exit ml-4 cursor-pointer h-7 w-6"
                    onClick={() => RemoveDocmentData(row.original.tran_id)}
                />
            ),
        }
    ];

    // console.log(user)
    const handleInputChange = (name: string, value: string) => {
        setformData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const fileUrl = URL.createObjectURL(file); // ✅ works for both image & pdf
            setformData((prevData) => ({
                ...prevData,
                Doc_Image: file
            }));
            setImageUrl(fileUrl);
            setImageFileName(file.name);
        }
    };

    const handleViewImage = () => {
        if (imageUrl) {
            setIsDialogOpen(true);
        }
    };

    const HandelUploadImage = async () => {

        if (!formData?.Doc_Name) {
            showSideAlert("Please Enter Document Name.", "warning");
            return;
        }

        if (!formData.Doc_Image) {
            showSideAlert("Please upload an image.", "warning");
            return;
        }

        console.log(formData, "formData")

        try {
            setIsLoading(true);
            const formDataToSend = new FormData();
            formDataToSend.append("compcode", user?.EMPCODE || "");
            formDataToSend.append("userName", user?.name || "");
            if (formData?.tran_id) {
                formDataToSend.append("tran_id", String(formData.tran_id));
            }
            formDataToSend.append("Doc_Name", formData.Doc_Name);
            formDataToSend.append("Doc_Image", formData.Doc_Image);

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/PayrollPolicies/uploadPayrollPolicies`,
                formDataToSend,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        compCode: user?.Comp_Code || "",
                        name: user?.name || "",
                    },
                }
            );

            console.log(response, "Upload successful:");
            if (response?.data?.Status == true) {
                showSideAlert(response?.data?.Message, "success");
                document.getElementById("imageInput").value = "";
                setformData({
                    Doc_Name: "",
                    Doc_Image: null,
                    SRNO: null,
                    tran_id: null, // ✅ reset it
                });
                setImageUrl(null)
            }
            ShowData()
        } catch (error) {
            showSideAlert(error?.response?.data?.Message, "warning");
        }
        finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        ShowData()
    }, [])

    const ShowData = async () => {
        setIsLoading(true);

        try {
            const result = await axios.get(
                `${process.env.NEXT_PUBLIC_URL}/Payrollpolicies/PayrollPolicies`,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            )

            console.log(result, "ViewData")
            setTabledata(result?.data?.Result ? result.data.Result : []);
        } catch (error) {
            console.error("Errorlllll", error);
        }
        finally {
            setIsLoading(false);
        }
    };

    const RemoveDocmentData = async (tran_id: number) => {
        setIsLoading(true);
        console.log(tran_id, "tran_id")

        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Payrollpolicies/removePolicy`,
                {
                    Loc_code: user?.branch,
                    userName: user?.name,
                    tran_id: tran_id,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            if (result?.data?.Status === true) {
                showSideAlert(result?.data?.Message || "Deleted Successfully", "success");
                // ShowData();
                setTabledata((prevData) =>
                    prevData.filter((item) => item.tran_id !== tran_id)
                );
            }

        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };


    const onRowDoubleClick = (row: any) => {
        const path = row?.path;
        const fileName = row?.File_Name;
        const fullUrl = path && fileName ? `${path}/${fileName}` : "";

        setformData((prevData) => ({
            ...prevData,
            Doc_Name: fileName || "",
            SRNO: row?.SRNO || null,
            tran_id: row?.tran_id || null,
            Doc_Image: null,
        }));

        setImageUrl(`https://erp.autovyn.com/backend/fetch?filePath=${fullUrl}`);
        setImageFileName(fileName);

        const fileInput: HTMLInputElement | null = document.getElementById("imageInput") as HTMLInputElement;
        if (fileInput) fileInput.value = "";
    };



    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                                <FaUsers size={34} className="" title="Payroll" />
                                <div className="ml-2">HR policies</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button variant={"print"} onClick={() => { history.back() }}>Back</Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">


                    <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
                        <Ainput
                            title="Document Name"
                            type="text"
                            name="Doc_Name"
                            value={formData?.Doc_Name}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <div className="mb-4 relative">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Document Image
                            </label>
                            <input
                                type="file"
                                name="image"
                                id="imageInput"
                                accept="image/png, image/jpeg, image/jpg, application/pdf"
                                className=" border-0 px-1.5 py-1.5 bg-white dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                onChange={handleFileChange}
                            />
                            <BsFillFileEarmarkImageFill className="absolute top-9 right-2 h-5 w-8  text-primaryop" />
                        </div>
                    </div>

                    <div className="lg:col-span-1 md:col-span-6 col-span-12 ">
                        <Button
                            variant="save"
                            className="col-span-12 sm:col-span-2 lg:col-span-1 text-sm w-full mt-6"
                            onClick={handleViewImage}
                            disabled={!imageUrl}
                        >
                            {imageFileName?.toLowerCase().endsWith(".pdf") ? "View PDF" : "View Image"}
                        </Button>
                    </div>


                    <div className="lg:col-span-1 md:col-span-6 col-span-12 ">
                        <Button
                            variant={formData?.tran_id ? "outline" : "update"}
                            className="col-span-12 sm:col-span-2 lg:col-span-1 text-sm w-full mt-6"
                            onClick={HandelUploadImage}
                            disabled={!formData.Doc_Name || !formData.Doc_Image}
                        >
                            {formData?.tran_id ? "UPDATE" : "Upload"}
                        </Button>
                    </div>


                    <div className="lg:col-span-12 md:col-span-12 col-span-12 ">
                        <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                            height={"400px"}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                        // onRowCountChange={setCount}
                        />
                    </div>

                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent
                    className="w-full dark:bg-primaryop backdrop-blur-sm bg-off max-w-screen-xl xs:h-[700px] p-1"
                    style={{ overflow: "hidden" }}
                >
                    <DialogHeader>
                        <DialogTitle>Document Preview</DialogTitle>
                        <hr className="bg-body-color" />
                        <DialogDescription>
                            <div>
                                {imageUrl && (
                                    <div className="col-span-12">
                                        <div className="p-1 rounded-lg">
                                            <div className="relative w-full h-[600px]">
                                                {imageFileName?.toLowerCase().endsWith(".pdf") ? (
                                                    <iframe
                                                        src={`${imageUrl}#toolbar=0`}
                                                        className="w-full h-full rounded border"
                                                        style={{ border: "none" }}
                                                        title="PDF Preview"
                                                    />
                                                ) : (
                                                    <img
                                                        src={imageUrl}
                                                        alt="Image Preview"
                                                        className="w-full h-full object-contain rounded"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}

                            </div>
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
            
        </div>
    )
}