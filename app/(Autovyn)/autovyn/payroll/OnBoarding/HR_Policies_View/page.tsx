"use client"
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import { FaFilePdf, FaUsers } from "react-icons/fa";
import FileViewer from "@/components/atoms/FileviewerBank";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import Image from 'next/image';


export default function page() {

    const user = useCurrentUser();
    const [tabledata, setTabledata] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const [selectedFileUrl, setSelectedFileUrl] = useState<string | null>(null);
    const [selectedFileName, setSelectedFileName] = useState<string | null>(null);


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
                    <div className="flex items-center space-x-5">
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
                            // onClick={() => handleViewFile(row.original.tran_id, row.original.SRNO, row.original.File_Name)}
                            />
                        )}
                        <div className=" flex gap-x-3">
                            <button
                                onClick={() => handleViewFile(row.original.tran_id, row.original.SRNO, row.original.File_Name, row.original.path)}
                                className="bg-primary px-4 py-2 font-medium hover:cursor-pointer shadow-lg text-white rounded-lg hover:scale-105"
                            >
                                View
                            </button>


                            <button
                                onClick={() => handleViewFileDownload(row.original.tran_id, row.original.SRNO, row.original.File_Name, row.original.path)}
                                className="bg-save px-2 py-2 font-medium hover:cursor-pointer shadow-lg text-white rounded-lg hover:scale-105"
                            >
                                Download
                            </button>
                        </div>
                        {/* <FileViewer fileLink={publicUrl} /> */}

                    </div>
                ) : null;
            },
        },
    ];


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

    const handleViewFile = async (tran_id, SRNO, File_Name, path) => {
        try {
            setIsLoading(true);
            await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Payrollpolicies/insertPolicyLog`,
                {
                    loc_code: user?.branch,
                    userName: user?.name,
                    emp_code: user?.EMPCODE,
                    tran_id,
                    view_flag: "1",
                    srno: SRNO,
                    doc_name: File_Name,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            const filePath = path && File_Name
                ? `https://erp.autovyn.com/backend/fetch?filePath=${path}/${File_Name}`
                : null;

            setSelectedFileUrl(filePath);
            setSelectedFileName(File_Name);
            setIsDialogOpen(true);
        } catch (error) {
            console.error("Error insertPolicyLog API:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleViewFileDownload = async (
        tran_id: number,
        SRNO: number,
        File_Name: string,
        path: string
    ) => {
        try {
            setIsLoading(true);

            // 1. Insert policy log
            await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Payrollpolicies/insertPolicyLog`,
                {
                    loc_code: user?.branch,
                    userName: user?.name,
                    emp_code: user?.EMPCODE,
                    tran_id,
                    view_flag: "2", // 👈 download
                    srno: SRNO,
                    doc_name: File_Name,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            // 2. Fetch actual file as blob
            const filePath = `${path}/${File_Name}`;
            const fileUrl = `https://erp.autovyn.com/backend/fetch?filePath=${filePath}`;

            const response = await axios.get(fileUrl, {
                responseType: "blob", // 👈 important
            });

            // 3. Create download link from blob
            const blob = new Blob([response.data]);
            const blobUrl = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = blobUrl;
            link.setAttribute("download", File_Name);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(blobUrl); // cleanup
        } catch (error) {
            console.error("Error downloading file:", error);
        } finally {
            setIsLoading(false);
        }
    };





    const onRowDoubleClick = (row) => {
        console.log(row)
    }

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                                <FaUsers size={34} className="" title="Payroll" />
                                <div className="ml-2">HR policies View</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button variant={"print"} onClick={() => { history.back() }}>Back</Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">

                    <div className="col-span-12">
                        <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />


            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent
                    className="w-full dark:bg-primaryop backdrop-blur-sm bg-off max-w-screen-xl xs:h-[600px] p-1"
                    style={{ overflow: "hidden" }}
                >
                    <DialogHeader>
                        <DialogTitle>Document Preview</DialogTitle>
                        <hr className="bg-body-color" />
                        <DialogDescription>
                            <div>
                                {selectedFileUrl && (
                                    <div className="col-span-12">
                                        <div className="p-1 rounded-lg">
                                            <div className="relative w-full h-[600px]">
                                                {selectedFileName?.toLowerCase().endsWith(".pdf") ? (
                                                    <iframe
                                                        src={`${selectedFileUrl}#toolbar=0`}
                                                        className="w-full h-full rounded border"
                                                        style={{ border: "none" }}
                                                        title="PDF Preview"
                                                    />
                                                ) : (
                                                    <img
                                                        src={selectedFileUrl}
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

