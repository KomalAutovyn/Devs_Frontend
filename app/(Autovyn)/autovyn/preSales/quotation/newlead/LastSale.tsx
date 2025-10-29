"use client"

import AButton from "@/components/atoms/Buttton"
import Eselect from "@/components/atoms/Eselect";
import Einput from "@/components/atoms/Einput";
import ATextArea from "@/components/atoms/textArea";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

export default function LastSale({ updateen }) {
    const { formData1, setFormData1 } = useFormData1()
    const { formData, setFormData } = useFormData()
    const user = useCurrentUser();




    const [Lost_Reason, setLost_Reason] = useState([])
    const [Cancellation_Reason, setCancellation_Reason] = useState([])
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);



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

    useEffect(() => {
        Dropdown()
    }, [])

    const Dropdown = async () => {
        // setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/dropdown`,
                {
                    loc_code: user?.branch
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            console.log(result.data.data)

            setLost_Reason(result.data.data.Reasons.filter(item => item.type === 1));
            setCancellation_Reason(result.data.data.Reasons.filter(item => item.type === 2));



        } catch (error) {
            console.error("Error", error);
        }
        finally {
            // setIsLoading(false);
        }
    };


    const [newEntry, setNewEntry] = useState({ misc_code: null, misc_name: '', misc_type: null, Loc_code: "" });
    const openModel = async (type: any) => {
        setNewEntry((newEntry) => ({
            ...newEntry,
            misc_type: type,
            Loc_code: user?.branch || ""
        }));


        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/maxcodeforadd`,
                {
                    misc_type: type
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            setNewEntry((newEntry) => ({
                ...newEntry,
                misc_code: response.data.Result || null,
            }));

            setIsDialogOpen(true);
        } catch (error) {
            console.error("Error fetching generated code:", error);
            const errorMessage = error.response?.data?.message || "Error fetching generated code:";
            showSideAlert(errorMessage, "warning")
        }
    };

    const updatamodel = async () => {
        if (!newEntry.misc_name) {
            showSideAlert("Please Enter The Name.", "warning");
            return;
        }
        setIsLoading(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/adddropdata`,
                {
                    newEntry
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            setIsDialogOpen(false);
            setNewEntry({})
            Dropdown()

        } catch (error) {
            const errorMessage = error.response?.data?.message || "An error occurred while fetching the code.";
            showSideAlert(errorMessage, "warning");
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (name: string, value: string) => {
        setFormData1((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleModalInputChange = (name: any, value: any) => {
        setNewEntry((newEntry) => ({
            ...newEntry,
            [name]: value,
        }));
    };





    const Reason = [
        { label: "Lost Sale", value: "Lost Sale" },
        { label: "Cancellation", value: "Cancellation" },
    ]

    return (
        <div>
           {formData1?.Enq_id && <div className=" w-full mt-1 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 ">
                <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                            Lost Sale/Cancellation
                        </div>
                        <div>
                            {/* {formData.flag &&
                                <Button variant={"update"} disabled={formData?.enq_status == null || formData?.enq_status == "0" ? false : true} onClick={updateen}>Update</Button>
                            } */}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-1 p-2">
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Date"
                            type="date"
                            name="Lost_Date"
                            value={formData1.Lost_Date}
                            handleInputChange={handleInputChange}
                             disabled={formData1.Enq_Stat=="2" || formData1.Enq_Stat=="5" || formData1.Enq_Stat=="1" || formData1.Enq_Stat=="7"}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={9}
                            title="Reason"
                            option={Reason}
                            name="Reason"
                            initialValue={formData1.Reason?.toString()}
                            handleInputChange={handleInputChange}
                            disabled={formData1.Enq_Stat=="2" || formData1.Enq_Stat=="5" || formData1.Enq_Stat=="1"  || formData1.Enq_Stat=="7"}
                        />
                    </div>

                    {formData1.Reason === "Lost Sale" && (
                        <div className="col-span-12 md:col-span-6 lg:col-span-3">
                            <Eselect
                                h={9}
                                title="Lost Reason"
                                option={Lost_Reason}
                                name="Lost_Reason"
                                initialValue={formData1.Lost_Reason?.toString()}
                                handleInputChange={handleInputChange}
                             disabled={formData1.Enq_Stat=="2" || formData1.Enq_Stat=="5" || formData1.Enq_Stat=="1"  || formData1.Enq_Stat=="7"}

                            />
                        </div>
                    )}


                    {formData1.Reason === "Cancellation" && (
                        <div className="col-span-12 md:col-span-6 lg:col-span-3">
                            <Eselect
                                h={9}
                                title="Cancellation Reason"
                                option={Cancellation_Reason}
                                name="Cancellation_Reason"
                                initialValue={formData1.Cancellation_Reason?.toString()}
                                handleInputChange={handleInputChange}
                             disabled={formData1.Enq_Stat=="2" || formData1.Enq_Stat=="5" || formData1.Enq_Stat=="1"  || formData1.Enq_Stat=="7"}

                            />
                        </div>
                    )}
                    {(formData1.Lost_Reason === "Other" || formData1.Cancellation_Reason === "Other") && (
                        <div className="col-span-12 md:col-span-6 lg:col-span-12">
                            <ATextArea
                                rows={2}
                                className="w-full dark:bg-primary dark:bg-opacity-10"
                                title="Specify Other Reason"
                                name="Other_Lost_Reason"
                                value={formData1.Other_Lost_Reason || ""}
                                handleInputChange={handleInputChange}
                             disabled={formData1.Enq_Stat=="2" || formData1.Enq_Stat=="5" || formData1.Enq_Stat=="1"  || formData1.Enq_Stat=="7"}

                            />
                        </div>
                    )}
                </div>

            </div>}

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-md ">
                    <DialogHeader>
                        <DialogTitle className="">Enquiry</DialogTitle>
                        <hr className="ml-2 bg-body-color" />
                    </DialogHeader>
                    <DialogDescription className=" animate-pulse-2s lg:h-[200px] md:h-[150px] h-[150px] overflow-y-scroll">
                        <div className="grid grid-cols-12 gap-2 p-1">
                            <div className="col-span-6">
                                <Ainput
                                    height={"7"}
                                    title={"Code"}
                                    type={"text"}
                                    name={"misc_code"}
                                    value={newEntry.misc_code}
                                    handleInputChange={handleModalInputChange}
                                    disabled
                                />
                            </div>
                            <div className="col-span-6">
                                <Ainput
                                    height={"7"}
                                    title={"Name"}
                                    type={"text"}
                                    name={"misc_name"}
                                    value={newEntry.misc_name}
                                    handleInputChange={handleModalInputChange}
                                />
                            </div>
                            <div className="col-span-12 md:mt-1 mt-1">
                                <Button className="ml-1 mt-6" variant={"update"} onClick={updatamodel}>Add</Button>
                            </div>
                        </div>
                    </DialogDescription>
                </DialogContent>
            </Dialog>


        </div>



    )
}