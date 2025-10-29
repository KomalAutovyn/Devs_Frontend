"use client"
import DataTable from "@/components/Templates/reactTable";
import Ainput from "@/components/atoms/Input"
import SelectSearch from "@/components/atoms/Select";
import ATextArea from "@/components/atoms/textArea";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Templates() {
    const columns = [
        { Header: "SR_no", accessor: "Misc_Code", align: "center" },
        { Header: "Employee Code", accessor: "AssetName", align: "center" },
        { Header: "Name", accessor: "Name", align: "center" },
        { Header: "dob", accessor: "dob", align: "center" },
        { Header: "dom", accessor: "Issue_Date", align: "center" },
        { Header: "designation", accessor: "Asset_Type", align: "center" },
        { Header: "location", accessor: "Asset_Serial", align: "center" },
        
    ];
    const [tabledata,setTabledata]=useState([])
    const [show,setShow]=useState(true)
    const [tableShow,setTableShow]=useState(false)
    const [formData, setFormData] = useState({
        name: "",
        Date: "",
        Template: ""
    })

    const handleInputChange = (name: any, value: any) => {
        setFormData(prevData => ({
            ...prevData,
            [name]: value,
        }));
        console.log(name);
    };
    const printPage=()=>{
        setShow(false)
        setTableShow(true)
    }
    
    return (
        <>
           {show && <div className=" w-full mt-0 p-0 shadow-signUp rounded-md  dark:bg-primary dark:bg-opacity-10">
                <div className="rounded-t bg-white mb-1 px-4 py-1 w-full dark:bg-primary dark:bg-opacity-10">
                    <div className="flex flex-col sm:flex-row items-center justify-between">
                        <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                            Templates Creation Form
                        </h1>
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-2 h-auto py-1 p-1">
                    <div className="col-span-4">
                        <Ainput
                            title={"Template Name:"}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name="name"
                            value={formData.name}
                        />
                    </div>
                    <div className="col-span-4">
                        <SelectSearch
                            title={"Send Date:"}
                            options={''}
                            handleInputChange={handleInputChange}
                            name={"Date"}
                            selectedValue={formData.Date}
                        />
                    </div>
                    <div className="col-span-4">
                        <SelectSearch
                            title={"Created Template:"}
                            options={''}
                            handleInputChange={handleInputChange}
                            name={""}
                            selectedValue={''}
                        />
                    </div>
                    <div className="col-span-6">
                        <ATextArea
                            title="Template Content:"
                            name="Template"
                            value={formData.Template}
                            handleInputChange={handleInputChange}
                            className="h-40 border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150 w-full"
                        />
                       
                    </div>

                    <div className="col-span-6">
                        <p className="text-sm font-bold">Keywords:</p>
                        <div>
                            <p></p>
                        </div>
                    </div>

                </div>
            </div>}

            {show && <div className="col-span-6">
                <div className="flex">
                    <Button variant={"save"}>create template</Button>
                    <div className="ml-2">
                        <Button variant={'update'} onClick={printPage}>print template</Button>
                    </div>
                </div>
            </div>}

           {tableShow && <div className="w-full h-full">
                <div className="grid grid-cols-12 dark:bg-primary dark:bg-opacity-10 shadow">
                    <div className="col-span-12 ">
                        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                            <div className="md:flex sm:flex  items-center justify-between">
                                <div className="md:text-xl sm:text-base md:flex text font-bold">
                                Templates Generation
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-3 flex">
                        <SelectSearch title={'Show'}/>
                    </div>
                    <div className="col-span-12">
                        <div className="p-2">
                            <DataTable
                                // onRowDoubleClick={handleRowDoubleClick}
                                //   setsellectedrowdata={setsellectedrowdata}
                                columns={columns}
                                data={tabledata}
                            //   handleapprove={handleapprove}
                            //   handlereject={handlereject}
                            //   texta={'shortlist'}
                            //   textr={'reject'}
                            //   showRejectButton={true}
                            />
                        </div>
                    </div>
                </div>
            </div>}
        </>
    )
}












 