"use client"

import AButton from "@/components/atoms/Buttton"
import Eselect from "@/components/atoms/Eselect";
import Einput from "@/components/atoms/Einput";
import ATextArea from "@/components/atoms/textArea";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";


export default function LastSale({updateen}) {
    const {formData1,setFormData1}=useFormData1()
    const {formData,setFormData}=useFormData()


    function getCurrentDate(monthsBack = 0) {
        const today = new Date();
        today.setMonth(today.getMonth() - monthsBack);
        const year = today.getFullYear();
        let month: number | string = today.getMonth() + 1;
        let day: number | string = today.getDate();
        if (month < 10) {
            month = "0" + month;
        }
        if (day < 10) {
            day = "0" + day;
        }
        return `${year}-${month}-${day}`;
    }
    const [currentDate, setCurrentDate] = useState(getCurrentDate())
    const handleInputChange = (name:any,value:any) => {
        setFormData1((prevRow) => ({
            ...prevRow,
            [name]: value
        }));
    }

 
    return (
        <div>
            <div className=" w-full mt-1 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 ">
                <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                            Lost Sale/Cancellation
                        </div>
                        <div>
                        {formData.flag &&
                            <Button variant={"update"} disabled={formData?.enq_status==null || formData?.enq_status=="0"? false : true} onClick={updateen}>Update</Button>
                              }
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-1 p-2">
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Lost Sale Date"
                            type="date"
                            name="Lost_Date"
                            value={formData1.Lost_Date}
                            handleInputChange={handleInputChange}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-9">
                        <ATextArea
                            rows={2}
                            className="w-full dark:bg-primary dark:bg-opacity-10"
                            title="Reason"
                            name="Lost_Reason"
                            value={formData1.Lost_Reason}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                </div>
            </div>
        </div>
    )
}