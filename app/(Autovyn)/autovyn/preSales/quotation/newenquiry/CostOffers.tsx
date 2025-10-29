"use client"

import AButton from "@/components/atoms/Buttton"
import Eselect from "@/components/atoms/Eselect";
import Einput from "@/components/atoms/Einput";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";


export default function CostOffers({updateen}) {

    const {formData1,setFormData1}=useFormData1()
    const {formData,setFormData}=useFormData()

    const handleInputChange = (name,value) => {
        setFormData1((prevRow) => ({
            ...prevRow,
            [name]: value
        }));

    }

    const handleBlur = (name: any, value: any) => {
        const number = parseFloat(value.replace(/[^0-9.-]/g, ''));
        const formattedValue = isNaN(number) ? '' : number.toFixed(2);
        setFormData1((prevData) => ({
            ...prevData,
            [name]: formattedValue,
        }));
    };

    useEffect(() => {
        calculateTotalOnRoadPrice();
    }, [
        formData1.Veh_Amt,
        formData1.Insu_Amt,
        formData1.RTO_Amt,
        formData1.war_Amt,
        formData1.Acc_Amt,
        formData1.Loy_Card_Amt,
        formData1.Other_Charge,
        formData1.Disc_Amt,
    ]);

    const calculateTotalOnRoadPrice = () => {
        const total =
            parseFloat(formData1.Veh_Amt || 0) +
            parseFloat(formData1.Insu_Amt || 0) +
            parseFloat(formData1.RTO_Amt || 0) +
            parseFloat(formData1.war_Amt || 0) +
            parseFloat(formData1.Acc_Amt || 0) +
            parseFloat(formData1.Loy_Card_Amt || 0) +
            parseFloat(formData1.Other_Charge || 0) -
            parseFloat(formData1.Disc_Amt || 0)


        setFormData1((prevData) => ({
            ...prevData,
            Total_Amt: total.toFixed(2),
        }));
    };
    
  
    return (
        <div>
            <div className=" w-full mt-1 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 ">
                <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                            Cost & offers
                        </div>
                        <div>
                           {formData.flag &&
                            <Button variant={"update"} disabled={formData?.enq_status==null || formData?.enq_status=="0"? false : true} onClick={updateen}>update</Button>
                              }
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-1 p-2">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Exshowroom Price"
                            type="number"
                            name="Veh_Amt"
                            value={formData1.Veh_Amt}
                            handleInputChange={handleInputChange}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Insurance Amount"
                            type="number"
                            name="Insu_Amt"
                            value={formData1.Insu_Amt}
                            handleInputChange={handleInputChange}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Rto Amount"
                            type="number"
                            name="RTO_Amt"
                            value={formData1.RTO_Amt}
                            handleInputChange={handleInputChange}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                    

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Extended Warranty Amount"
                            type="number"
                            name="war_Amt"
                            value={formData1.war_Amt}
                            handleInputChange={handleInputChange}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Accessory Amount"
                            type="number"
                            name="Acc_Amt"
                            value={formData1.Acc_Amt}
                            handleInputChange={handleInputChange}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Loyalty Card Amount"
                            type="number"
                            name="Loy_Card_Amt"
                            value={formData1.Loy_Card_Amt}
                            handleInputChange={handleInputChange}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Other Charges"
                            type="number"
                            name="Other_Charge"
                            value={formData1.Other_Charge}
                            handleInputChange={handleInputChange}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Discount(-)"
                            type="number"
                            name="Disc_Amt"
                            value={formData1.Disc_Amt}
                            handleInputChange={handleInputChange}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Total Price"
                            type="number"
                            readOnly={true}
                            name="Total_Amt"
                            value={formData1.Total_Amt}
                            handleInputChange={handleInputChange}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}