"use client"
import { Button } from "@/components/ui/button";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import Ainput from "@/components/atoms/Input";
import Swal from "sweetalert2";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";

export default function Allotment() {
const user=useCurrentUser()
    const { formData1, setFormData1 } = useFormData1()
    const { formData, setFormData } = useFormData()

    const handleInputChange = (name: any, value: any) => {
        setFormData1((prevRow) => ({
            ...prevRow,
            [name]: value
        }));
    }

    const alotchasno_api = async () => {
        // setIsLoading(true);
        console.log(formData1.rowdata,formData1,"rowdata")
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/alotchasno`,
               {tran_id: formData1.tran_id,
                Alot_chas: formData1.Alot_chas
               },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(result.data.Message, "result update data")
        if(result.data.Status===true){
            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Allot successfully.",
            });}
            else{
                Swal.fire({
                    icon: "warning",
                    title: "warning!",
                    text: result.data.Message,
                });}
          
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            // setIsLoading(false);
        }
    };

    const dealotchasno_api = async () => {
        // setIsLoading(true);
        console.log(formData1.rowdata,formData1,"rowdata")
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/dealotchasno`,
               {tran_id: formData1.tran_id
               },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setFormData1((prevRow) => ({
                ...prevRow,
                Alot_chas: ""
            }));
            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "De-Allot successfully.",
            });
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            // setIsLoading(false);
        }
    };
    
    return (
        <div>
            <div className=" w-full mt-1 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 ">
                <div className="rounded-t bg-white dark:bg-dark   px-6 py-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                            Allotment
                        </div>
                        <div>

                            {/* <Button variant={"update"} disabled={formData?.enq_status == null || formData?.enq_status == "0" ? false : true} onClick={updateen}>update</Button> */}

                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-1 p-2">
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                         disabled={formData?.enq_status==null || formData?.enq_status=="0"? false : true}
                            title="Chassis Number"
                            type="text"
                            name="Alot_chas"
                            value={formData1?.Alot_chas}
                            handleInputChange={handleInputChange}
                        />
                    </div>


                    <div className="col-span-3 sm:col-span-2 md:col-span-2 lg:col-span-1 mt-6">
                        <Button disabled={formData?.enq_status==null || formData?.enq_status=="0"? false : true}  variant={"update"} onClick={alotchasno_api}>Allot</Button>
                         
                    </div>
                    <div className="col-span-2 sm:col-span-1 md:col-span-2 lg:col-span-1 mt-6 sm:justify-center">
                        <Button disabled={formData?.enq_status==null || formData?.enq_status=="0"? true : false}  variant={"save"} onClick={dealotchasno_api}>De-Allot</Button>  
                    </div> 
                </div>
            </div>
        </div>
    )
}