"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import FileViewer from "@/components/atoms/Fileviewer";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
const NewApplicationForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [tabledata, setTabledata] = useState([]);
    const [search,setSearch]=useState(null)
    const user = useCurrentUser();
    const columns = [
        { Header: "NAME", accessor: "NAME", align: "left" },
        { Header: "EMAIL", accessor: "EMAIL", align: "left" },
        { Header: "MOBILE NO", accessor: "MOB_NO", align: "left" },
        { Header: "QUALIFICATION", accessor: "HIGH_QUAL", align: "left" },
        { Header: "percentage", accessor: "PASSING_PER", align: "left" },
        { Header: "GENDER", accessor: "GENDER", align: "left" },
        { Header: "Experience ", accessor: "EXP_IN_YEAR", align: "left" },
        { Header: "CURRENT CTC", accessor: "CURRENT_CTC", align: "left" },
        { Header: "DESIGNATION", accessor: "DESIGNATION", align: "left" },
        { Header: "SKILLS", accessor: "SKILLS", align: "left" },
       {
            Header: "Resume",
            accessor: "hidshif",
            align: "left",
            Cell: ({ row }) => {
                const resumeUrl = row.original.resume_path;
                if (!resumeUrl) {
                    return "No resume"; // Display text for missing resumes
                }
                return <FileViewer fileLink={ `${process.env.NEXT_PUBLIC_imagepath}${resumeUrl}`} />;
            }
        }

    ];
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/SearchResume`,
                { LOC_CODE: user?.branch },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setTabledata(response.data);
        } catch (error) {
            console.error("Error:", error);
        }
        finally {
            setIsLoading(false);
        }
    };

    const onRowDoubleClick = (row) => {
        console.log(row, "slsls")
    }
    return (
        <div className="w-full  ">
            <div className="grid grid-cols-12 dark:bg-primary dark:bg-opacity-10 shadow">
                <div className="col-span-12 ">
                    <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                        <div className="md:flex sm:flex  items-center justify-between">
                        <div className="md:text-xl sm:text-base md:flex text font-bold uppercase">
                                <div className="flex">
                                    <FaUsers size={34} className="mt-1" title="Payroll" />
                                    <MediumTitle text="  Search Resume" />
                                </div>
                            </div>
                            <Button size={"default"} variant={"print"} onClick={() => { history.back() }} className="mr-3">back</Button>
                        </div>
                    </div>
                </div>
                <div className="col-span-12">
                    <div className="p-1">
                        <DataTable
                            onRowDoubleClick={onRowDoubleClick}
                            columns={columns}
                            data={tabledata || []}
                            height={"800px"}
                            key={JSON.stringify(tabledata)}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
};

export default NewApplicationForm;