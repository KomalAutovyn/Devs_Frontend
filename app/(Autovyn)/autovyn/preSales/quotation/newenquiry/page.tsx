"use client"
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import Eselect from "@/components/atoms/Eselect";
import { use, useEffect, useRef, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useReactToPrint } from "react-to-print";
import ImageA from "@/components/atoms/Image";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import { MouseEventHandler } from "react"
import FollowUp from "./followup";
import Booking from "./Booking";
import CostOffers from "./CostOffers";
import Docupload from "./DocUpload";
import LastSale from "./LastSale";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Allotment from "./Allotment";
import Ainput from "@/components/atoms/Input";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";



export default function enquiryDetails() {

    const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
        event: React.MouseEvent<HTMLButtonElement, MouseEvent>
    ) => {
        const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
        setActiveTab(tabNumber);
    };
    const [activeTab, setActiveTab] = useState<number>(1);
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




    function getCurrentDate(monthsBack = 0) {
        const today = new Date();
        today.setMonth(today.getMonth() - monthsBack);
        const year = today.getFullYear();
        let month = today.getMonth() + 1;
        let day = today.getDate();
        if (month < 10) {
            month = "0" + month;
        }
        if (day < 10) {
            day = "0" + day;
        }
        return `${year}-${month}-${day}`;
    }

    useEffect(() => {
        setFormData1((prevRow) => ({
            ...prevRow,
            enquiry_date: getCurrentDate()
        }));
    }, [])

    const [dateTime, setDateTime] = useState('')
    useEffect(() => {
        const now = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDate = new Intl.DateTimeFormat('en-US', options).format(now);
        setDateTime(formattedDate);
    }, []);


    const quantity = Array.from({ length: 9 }, (_, i) => ({
        value: (i + 1).toString(),
        label: (i + 1).toString(),
    }));

    const user = useCurrentUser();
    const { formData, setFormData } = useFormData()
    const { formData1, setFormData1 } = useFormData1()
    const [isLoading, setIsLoading] = useState(false);
    const [company, setCompany] = useState({});
    const [Tehsil, setTehsil] = useState()
    const [District, setDistrict] = useState([])
    const [state, setState] = useState([])
    const [paymentMode, setPaymentMode] = useState([])
    const [Financier, setFinancier] = useState([])
    const [modelGroup, setModelGroup] = useState([])
    const [Variant, setVariant] = useState([])
    const [CreatedOpstion, setCreatedOpstion] = useState([])
    const [errors, setErrors] = useState({});
    const [Enqsourceoptions, setEnqsourceoptions] = useState([])
    const [Cust_occ_options, setCust_occ_options] = useState([])
    const [isDialogOpen, setIsDialogOpen] = useState(false);


    const StatusOption = [
        { value: "0", label: "Open Enquiry" },
        { value: "4", label: "Allotted Enquiry" },
        { value: "1", label: "Delivered Enquiry" },
        { value: "2", label: "Lost Enquiry" },
    ];



    const printapi = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/PrintHeader`,
                {
                    multi_loc: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setCompany(result.data.company[0]);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    

    const maxenquirynoapi = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/maxenquiryno`,
                null,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
           
            setFormData1((prevData) => ({
                ...prevData,
                Enq_No: result.data.Result.tran_id
            }));
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        printapi()
        maxenquirynoapi()
    }, [])

    useEffect(() => {
        Dropdown()
    }, [])

    const Dropdown = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/dropdown`,
                {
                    loc_code: user?.branch
                },
                {
                    headers: { compcode: user?.Comp_Code,name:user?.name},
                }
            );
            setDistrict(result.data.data.district)
            setState(result.data.data.state)
            setPaymentMode(result.data.data.pymt_mode)
            setFinancier(result.data.data.financer)
            setModelGroup(result.data.data.model_group)
            setCreatedOpstion(result.data.data.dse)
            setTehsil(result.data.data.Teh_Code)
            setCust_occ_options(result.data.data.cust_occ)
            setEnqsourceoptions(result.data.data.source)
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };




    useEffect(() => {
        if (formData1.Modl_Code) {
            Modelvariant()
        }
    }, [formData1.Modl_Code])


    const Modelvariant = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/varient`,
                {
                    ModelGroup: `${formData1.Modl_Code}`,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setVariant(result.data.Result);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const savedata = async () => {
        setIsLoading(true);
        const data = {
            formdata1: { ...formData1, Loc_Code: user?.branch },
        };
        try {

            if (!formData1.Enq_No) {
                showSideAlert("Please fill it out the Enquiry Number.", "warning");
                return;
            } else if (!formData1.enquiry_date) {
                showSideAlert("Please fill it out the Enquiry Date.", "warning");
                return;
            } else if (!formData1.Ledg_Name) {
                showSideAlert("Please fill out the Customer Name.", "warning");
                return;
            } else if (!formData1.Ph1) {
                showSideAlert("Please fill out the Mobile No.", "warning");
                return;
            } else if (!formData1.Modl_Code) {
                showSideAlert("Please fill out the Model Group.", "warning");
                return;
            } else if (!formData1.Modl_Var) {
                showSideAlert("Please fill out the Model Variant.", "warning");
                return;
            } else if (!formData1.DSE_Gen) {
                showSideAlert("Please fill out the Created By.", "warning");
                return;
            } else if (!formData1.Qty) {
                showSideAlert("Please fill out the Quantity.", "warning");
                return;
            } else if (!formData1.Stat_Code) {
                showSideAlert("Please fill out the State.", "warning");
                return;
            }
            else if (!formData1.Enq_Src) {
                showSideAlert("Please fill out the Source of Enquiry.", "warning");
                return;
            }
            else if (formData1.Lost_Date && !formData1?.Lost_Reason) {
                showSideAlert("Please fill out the Lost Reason.", "warning");
                return;
            }
            else if (formData1.Enq_Stat == "2" && !formData1.Lost_Date && !formData1.Lost_Reason) {
                showSideAlert("Please fill out the Lost Date and Lost Reason.", "warning");
                return;
            }

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/insertenquiry`,
                data,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Data Save successfully.",
            });
            setFormData((prevData) => ({
                ...prevData,
                enquiry_no: formData1.Enq_No,
                ENQNO: true
            }));
            refresh()
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const updateen = async () => {
        setIsLoading(true);
        const data = {
            formdata1: { ...formData1, Loc_Code: user?.branch },
        };
        try {
            if (!formData1.Enq_No) {
                showSideAlert("Please fill it out the Enquiry Number.", "warning");
                return;
            } else if (!formData1.enquiry_date) {
                showSideAlert("Please fill it out the Enquiry Date.", "warning");
                return;
            } else if (!formData1.Ledg_Name) {
                showSideAlert("Please fill out the Customer Name.", "warning");
                return;
            } else if (!formData1.Ph1) {
                showSideAlert("Please fill out the Mobile No.", "warning");
                return;
            } else if (!formData1.Modl_Code) {
                showSideAlert("Please fill out the Model Group.", "warning");
                return;
            } else if (!formData1.Modl_Var) {
                showSideAlert("Please fill out the Model Variant.", "warning");
                return;
            } else if (!formData1.DSE_Gen) {
                showSideAlert("Please fill out the Created By.", "warning");
                return;
            } else if (!formData1.Qty) {
                showSideAlert("Please fill out the Quantity.", "warning");
                return;
            } else if (!formData1.Stat_Code) {
                showSideAlert("Please fill out the State.", "warning");
                return;
            }
            else if (!formData1.Enq_Src) {
                showSideAlert("Please fill out the Source of Enquiry.", "warning");
                return;
            }
            else if (formData1.Lost_Date && !formData1?.Lost_Reason) {
                showSideAlert("Please fill out the Lost Reason.", "warning");
                return;
            }
            else if (formData1.Enq_Stat == "2" && !formData1.Lost_Date && !formData1.Lost_Reason) {
                showSideAlert("Please fill out the Lost Date and Lost Reason.", "warning");
                return;
            }

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/updateenquiry`,
                data,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );

            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Data update successfully.",
            });
            refresh()
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        if (formData.enq_id) {
            SetData();
        }
    }, [formData.enq_id]);

    const SetData = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/viewenquiryrowdata`,
                {
                    loc_code: user?.branch,
                    tran_id: formData.enq_id,
                },
                {
                    headers: { compcode: user?.Comp_Code,name:user?.name},
                }
            );
            setFormData1(result.data.data)

        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };

    const [data, setData] = useState({
        Teh_Code_label: "",
        Dist_Code_label: "",
        Stat_Code_label: "",
        Modl_Code_label: "",
        Pymt_Mode_label: "",
        Fin_Code_label: "",
        DSE_Gen_label: "",
        Enq_Src_label: "",
        Cust_Ocu_label: "",
        Enq_Stat_label: "",
    })

    const updateLabel = (dataArray: any, formDataKey: any, labelKey: any, setData: any, currentLabel: any) => {
        if (dataArray) {
            const filteredArray = dataArray.filter((obj: any) => obj.value == formDataKey);
            if (filteredArray.length > 0) {
                const newLabel = filteredArray[0]?.label;
                if (newLabel !== currentLabel) {
                    setData((prevData: any) => ({
                        ...prevData,
                        [labelKey]: newLabel,
                    }));
                }
            }
        }
    };

    useEffect(() => {
        updateLabel(Tehsil, formData1.Teh_Code, 'Teh_Code_label', setData, data.Teh_Code_label);
    }, [formData1.Teh_Code, Tehsil]);

    useEffect(() => {
        updateLabel(District, formData1.Dist_Code, 'Dist_Code_label', setData, data.Dist_Code_label);
    }, [formData1.Dist_Code, District]);

    useEffect(() => {
        updateLabel(state, formData1.Stat_Code, 'Stat_Code_label', setData, data.Stat_Code_label);
    }, [formData1.Stat_Code, state]);

    useEffect(() => {
        updateLabel(modelGroup, formData1.Modl_Code, 'Modl_Code_label', setData, data.Modl_Code_label);
    }, [formData1.Modl_Code, modelGroup]);

    useEffect(() => {
        updateLabel(paymentMode, formData1.Pymt_Mode, 'Pymt_Mode_label', setData, data.Pymt_Mode_label);
    }, [formData1.Pymt_Mode, paymentMode]);

    useEffect(() => {
        updateLabel(Financier, formData1.Fin_Code, 'Fin_Code_label', setData, data.Fin_Code_label);
    }, [formData1.Fin_Code, Financier]);

    useEffect(() => {
        updateLabel(Enqsourceoptions, formData1.Enq_Src, 'Enq_Src_label', setData, data.Enq_Src_label);
    }, [formData1.Enq_Src, Enqsourceoptions]);

    useEffect(() => {
        updateLabel(Cust_occ_options, formData1.Cust_Ocu, 'Cust_Ocu_label', setData, data.Cust_Ocu_label);
    }, [formData1.Cust_Ocu, Cust_occ_options]);

    useEffect(() => {
        updateLabel(CreatedOpstion, formData1.DSE_Gen, 'DSE_Gen_label', setData, data.DSE_Gen_label);
    }, [formData1.DSE_Gen, CreatedOpstion]);

    useEffect(() => {
        updateLabel(StatusOption, formData1.Enq_Stat, 'Enq_Stat_label', setData, data.Enq_Stat_label);
    }, [formData1.Enq_Stat, StatusOption]);

    const handleInputChange = (name: string, value: string) => {
        setFormData1((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const componentRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });

    const refresh = () => {
        setFormData1(
            {
                flag: false,
                tran_id: null,
                update: null,
                enquiry_date: getCurrentDate(),
                Enq_No: null,
                Ledg_Name: null,
                Ph1: null,
                Modl_Code: null,
                DSE_Gen: null,
                Enq_Stat: null,
                Qty: null,
                Ledg_Add1: null,
                Teh_Code: null,
                Dist_Code: null,
                Stat_Code: null,
                Pin_Code: null,
                Email_Id: null,
                Ph2: null,
                Enq_Src: null,
                Cust_Ocu: null,
                Pymt_Mode: null,

                Full_Pymt: null,
                Fin_Code: null,
                Export_Type: "1",
                ServerId: "1",
                Modl_Var: null,
                Exp_Del_Date: null,
                ImgSourseArray: [],
                ImgSourseArray1: [],
                imageSrc: null,
                imageSrc1: null,
                rowdata: [],

                Veh_Amt: null,
                Insu_Amt: null,
                RTO_Amt: null,
                war_Amt: null,
                Acc_Amt: null,
                Loy_Card_Amt: null,
                Other_Charge: null,
                Disc_Amt: null,
                Total_Amt: null,

                Book_Date: null,
                Book_No: null,
                Book_Amt: null,
                Book_Mode: null,
                Book_Rem: null,

                Lost_Date: null,
                Lost_Reason: null,
                Alot_chas: null,
                book_attachment: null,
            }
        )
        maxenquirynoapi()
        setFormData((prevData) => ({
            ...prevData,
            flag: false,
        }));

    }

    const router = useRouter();
    const gotoquotation = () => {
        // const url = `/autovyn/incentive/quotation/quotationform`;
        const url = `/autovyn/preSales/quotation/quotationform`;
        router.push(url);
        setFormData({
            flag: false,
            enquiry_no: formData1.Enq_No,
            date: formData1.enquiry_date,
            whatsApp_no: formData1.Ph1,
            email: formData1.Email_Id,
            address: formData1.Ledg_Add1,
            party_name: formData1.Ledg_Name,
            quantity: formData1.Qty,
            model: formData1.Modl_Code,
            variant: formData1.Modl_Var,
            flagforquotation: true,
            enq_id: ""
        });
        refresh()
    };

     


    const [newEntry, setNewEntry] = useState({ misc_code: null, misc_name: '', misc_type: null, Loc_code: "" });
    const openModel = async (type:any) => {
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
                    headers: { compcode: user?.Comp_Code,name:user?.name},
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
            showSideAlert(errorMessage,"warning")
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
                    headers: { compcode: user?.Comp_Code,name:user?.name},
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

    const handleModalInputChange = (name:any, value:any) => {
        setNewEntry((newEntry) => ({
            ...newEntry,
            [name]: value,
        }));
    };

    return (
        <div>
            <div>

                <div className="rounded-t bg-white mb-1 px-1 py-1 w-full dark:bg-primary dark:bg-opacity-10">
                    <div className="flex flex-col sm:flex-row items-center justify-between">
                        <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                            Enquiry Details
                        </h1>
                        <div className="mt-2 sm:mt-0">
                            {!formData.flag &&
                                <Button className="ml-1" variant={"save"} onClick={savedata} >save</Button>
                            }
                            {formData.flag && <>
                                <Button className="ml-1" disabled={formData?.enq_status == null || formData?.enq_status == "0" ? false : true} variant={"update"} onClick={updateen} >update</Button>
                                <Button className="ml-1" variant={"update"} onClick={gotoquotation} >quotation</Button>
                                <Button className="ml-1" variant={"print"} onClick={handlePrint} >print</Button> </>}
                                <Button className="ml-1" variant={"print"} onClick={refresh} >refresh</Button>
                                <Button className="ml-1" variant={"print"} onClick={()=>{history.back()}} >back</Button>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-12 shadow-sticky rounded dark:bg-primary dark:bg-opacity-10  gap-1 p-1">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Ainput
                            height={"7"}
                            title="Enquiry Number"
                            type="text"
                            name="Enq_No"
                            disabled
                            value={formData1.Enq_No}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Ainput
                            height={"7"}
                            title={"Enquiry Date"}
                            type="date"
                            handleInputChange={handleInputChange}
                            name={"enquiry_date"}
                            value={formData1.enquiry_date}
                            redlabel="*"
                            disabled="true"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Ainput
                            height={"7"}
                            title={"Customer Name"}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name={"Ledg_Name"}
                            value={formData1.Ledg_Name}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Ainput
                            height={"7"}
                            title={"Mobile Number"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={'Ph1'}
                            value={formData1.Ph1}
                            onInput={(e) => {
                                const value = e.target.value.replace(/\D/g, '');
                                e.target.value = value.slice(0, 10);
                            }}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Eselect
                            h={"9"}
                            title={"Model group"}
                            option={modelGroup}
                            name={"Modl_Code"}
                            initialValue={formData1.Modl_Code}
                            handleInputChange={handleInputChange}
                            redlabel="*"

                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Eselect
                            h={"9"}
                            title={"Model variant"}
                            option={Variant}
                            name={"Modl_Var"}
                            initialValue={formData1.Modl_Var}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Eselect
                            h={"9"}
                            title={"Created by"}
                            option={CreatedOpstion}
                            name={"DSE_Gen"}
                            initialValue={formData1.DSE_Gen}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Eselect
                            h={"9"}
                            title="Quantity"
                            option={quantity}
                            name="Qty"
                            initialValue={formData1.Qty}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Eselect
                            h={"9"}
                            title={"Status"}
                            option={StatusOption}
                            name={"Enq_Stat"}
                            initialValue={formData1.Enq_Stat}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                        <Ainput
                            height={"7"}
                            title={"Exp.Delv. Date"}
                            type={"date"}
                            name={"Exp_Del_Date"}
                            value={formData1.Exp_Del_Date}
                            handleInputChange={handleInputChange}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-12 lg:col-span-4">
                        <Eselect
                            h={"9"}
                            title={"Description"}
                            disabled={true}
                            option={Variant}
                            name={"Modl_Var"}
                            initialValue={formData1.Modl_Var}
                            handleInputChange={handleInputChange}
                        />
                    </div>
                </div>


                <div className="grid grid-cols-12 shadow-sticky rounded  w-full mt-1 gap-1 ">
                    <div className="lg:col-span-8 md:col-span-12 col-span-12 shadow-md rounded-md  dark:bg-primary dark:bg-opacity-10">
                        <div className="grid grid-cols-12 p-1 gap-1">
                            <div className="lg:col-span-6 col-span-12 md:col-span-12">
                                <Ainput
                                    height={"7"}
                                    title={"Customer Address"}
                                    type={"text"}
                                    name={"Ledg_Add1"}
                                    value={formData1.Ledg_Add1}
                                    handleInputChange={handleInputChange}
                                />
                            </div>
                            <div className="lg:col-span-6 sm:col-span-6 col-span-12 md:col-span-6">
                                <Ainput
                                    height={"7"}
                                    title={"Email"}
                                    type={"text"}
                                    name={"Email_Id"}
                                    value={formData1.Email_Id}
                                    handleInputChange={handleInputChange}
                                    errorMessage={errors.Email_Id ? "Invalid Email Address" : ""}
                                />
                            </div>
                            <div className="lg:col-span-3 sm:col-span-6 col-span-12 md:col-span-6 ">
                                <Ainput
                                    height={"7"}
                                    title={"Pin Code"}
                                    type={"text"}
                                    name={"Pin_Code"}
                                    value={formData1.Pin_Code}
                                    handleInputChange={handleInputChange}
                                    onInput={(e) => {
                                        const value = e.target.value.replace(/\D/g, '');
                                        e.target.value = value.slice(0, 6);
                                    }}
                                />
                            </div>

                            <div className="lg:col-span-3  col-span-11 md:col-span-5">
                                <Eselect
                                    h={"9"}
                                    title={"City"}
                                    option={District}
                                    name={"Dist_Code"}
                                    initialValue={formData1.Dist_Code}
                                    handleInputChange={handleInputChange}
                                />
                            </div>
                            <Button className="mt-6" variant={"save"} onClick={() => openModel(1)}>+</Button>
                            <div className="lg:col-span-4 col-span-11 md:col-span-5">
                                <Eselect
                                    h={"9"}
                                    title={"State"}
                                    option={state}
                                    name={"Stat_Code"}
                                    initialValue={formData1.Stat_Code}
                                    handleInputChange={handleInputChange}
                                    redlabel="*"
                                />
                            </div>
                            <Button className="mt-6" variant={"save"} onClick={() => openModel(3)}>+</Button>
                        </div>
                    </div>
                    <div className="lg:col-span-4 md:col-span-12 col-span-12 shadow-md    rounded-md  dark:bg-primary dark:bg-opacity-10">
                        <div className="grid grid-cols-12 gap-1 p-1">
                            <div className="lg:col-span-6 md:col-span-6 col-span-12 flex">
                                <Eselect
                                    h={"9"}
                                    title={"Source of Enquiry"}
                                    option={Enqsourceoptions}
                                    name={"Enq_Src"}
                                    initialValue={formData1.Enq_Src?.toString()}
                                    handleInputChange={handleInputChange}
                                    redlabel="*"
                                />
                                <Button className="mt-7 py-0.5 px-0.5" variant={"save"} onClick={() => openModel(17)}>+</Button>
                            </div>
                            <div className="lg:col-span-6 md:col-span-6 col-span-12 flex">
                                <Eselect
                                    h={"9"}
                                    title={"Customer Occupation"}
                                    option={Cust_occ_options}
                                    name={"Cust_Ocu"}
                                    initialValue={formData1.Cust_Ocu?.toString()}
                                    handleInputChange={handleInputChange}
                                />
                                <Button className="mt-7 py-0.5 px-0.5" variant={"save"} onClick={() => openModel(11)}>+</Button>
                            </div>
                            <div className="lg:col-span-6 md:col-span-6 col-span-12 flex">
                                <Eselect
                                    h={"9"}
                                    title={"Payment Mode"}
                                    option={paymentMode}
                                    name={"Pymt_Mode"}
                                    initialValue={formData1.Pymt_Mode}
                                    handleInputChange={handleInputChange}
                                />
                                <Button className="mt-7 py-0.5 px-0.5" variant={"save"} onClick={() => openModel(39)}>+</Button>
                            </div>
                            <div className="lg:col-span-6 md:col-span-6 col-span-12 flex">
                                <Eselect
                                    h={"9"}
                                    title={"Preferred Financier"}
                                    option={Financier}
                                    name={"Fin_Code"}
                                    initialValue={formData1.Fin_Code}
                                    handleInputChange={handleInputChange}
                                />
                                <Button className="mt-7 py-0.5 px-0.5" variant={"save"} onClick={() => openModel(8)}>+</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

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

            <div className="hidden print:block" ref={componentRef}>
                <div className="grid grid-cols-12 justify-between ml-4 mr-4 mt-2 ">
                    <div className="col-span-2 flex align-text-bottom justify-center">
                        <ImageA alt="image" src="/logo.png" height={80} width={100} className="h-16" />
                    </div>
                    <div className="col-span-8">
                        <p className="flex justify-center uppercase text-2xl text-center font-medium">{company?.Comp_Name}</p>
                        <p className="flex justify-center uppercase font-serif  -mt-1">{company?.Godw_Add2}</p>
                        <p className="flex justify-center uppercase font-serif -mt-1">{company?.Godw_Add3}</p>
                        <p className="flex justify-center uppercase font-serif -mt-1">{company?.Godw_Name}</p>
                        <p className="flex justify-center uppercase font-serif -mt-1 ">{company?.Godw_Add1}</p>
                    </div>
                    <div className="col-span-2 flex align-text-bottom justify-center relative">
                        {/* <ImageA alt="image" src="/images.png" className="object-contain h-full w-full mt-4 -ml-6" /> */}
                    </div>
                </div>
                <div className="grid grid-cols-12 justify-between ml-4 mr-4">
                    <div className="col-span-3  justify-center">
                        <p className="flex justify-start uppercase -mt-1 ml-2">Cin: - {company?.GST_No}</p>
                        <p className="flex justify-start uppercase -mt-1 ml-2"> Date: - {getCurrentDate()}</p>
                    </div>
                    <div className="col-span-6 ">
                        <p className="flex justify-center uppercase text-base -mt-1">{""}</p>
                    </div>
                    <div className="col-span-3  justify-start">
                        <p className="flex justify-start uppercase -mt-1 ">Pan: - {company?.PAN_No}</p>
                        <p className="flex justify-start uppercase text-sm  -mt-1 ">Gstin: - {company?.GST_No}</p>
                    </div>
                </div>
                <hr className="ml-4 mr-4 mt-2" />



                <div className="p-1 max-w-2xl mx-auto">
                    <div className="border p-1">
                        <h1 className="text-xl font-bold text-center mb-1 uppercase">Enquiry Details</h1>

                        <div className="">
                            <table className="min-w-full bg-white border border-gray-300">
                                <tbody>
                                    <tr>
                                        <td className="border px-1 font-semibold">ENQUIRY NUMBER</td>
                                        <td className="border px-1">{formData1?.Enq_No}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">ENQUIRY DATE</td>
                                        <td className="border px-1">{formData1?.enquiry_date}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">CUSTOMER NAME</td>
                                        <td className="border px-1">{formData1?.Ledg_Name}</td>
                                    </tr>
                                    <tr>
                                        <td className="border  w-1/2 px-1 font-semibold ">MOBILE NUMBER</td>
                                        <td className="border  w-1/2 px-1">{formData1?.Ph1}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">MODEL GROUP</td>
                                        <td className="border px-1">{data?.Modl_Code_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">CREATED BY</td>
                                        <td className="border px-1">{data?.DSE_Gen_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">STATUS</td>
                                        <td className="border px-1">{data?.Enq_Stat_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">QUANTITY</td>
                                        <td className="border px-1">{formData1?.Qty}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">EXP.DELV. DATE</td>
                                        <td className="border px-1">{formData1?.Exp_Del_Date}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">CUSTOMER ADDRESS</td>
                                        <td className="border px-1">{formData1?.Ledg_Add1}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">PIN CODE</td>
                                        <td className="border px-1">{formData1?.Pin_Code}</td>
                                    </tr>
                                    {/* <tr>
                                        <td className="border px-1 font-semibold">TEHSIL/AREA</td>
                                        <td className="border px-1">{data?.Teh_Code_label}</td>
                                    </tr> */}
                                    <tr>
                                        <td className="border px-1 font-semibold">DISTRICT</td>
                                        <td className="border px-1">{data?.Dist_Code_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">STATE</td>
                                        <td className="border px-1">{data?.Stat_Code_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">EMAIL</td>
                                        <td className="border px-1">{formData1?.Email_Id}</td>
                                    </tr>
                                    <tr>
                                        {/* <td className="border px-1 font-semibold">WHATSAPP NUMBER</td> */}
                                        <td className="border px-1">{formData1?.Ph2}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">SOURCE OF ENQUIRY</td>
                                        <td className="border px-1">{data?.Enq_Src_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">CUSTOMER OCCUPATION</td>
                                        <td className="border px-1">{data?.Cust_Ocu_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">PAYMENT MODE</td>
                                        <td className="border px-1">{data?.Pymt_Mode_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">PREFERRED FINANCIER</td>
                                        <td className="border px-1">{data?.Fin_Code_label}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="col-span-12 ml-2 mr-2 mt-2 flex justify-between">
                        {/* <p>Created_by: - {formData?.create_by}</p> */}
                        <p>Printed on: - {dateTime}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-12 w-full mt-1">
                <div className="col-span-12 w-full h-auto flex flex-wrap justify-between bg-white dark:bg-primary dark:bg-opacity-10 shadow rounded ">
                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 1 ? "bg-primary text-white" : "text-black dark:text-white"}`}
                        data-tab-number="1"
                        onClick={handleTabClick}
                    >
                        FollowUp
                    </button>
                    <button
                        className={`px-4 py-1 text-sm mt-2 mb-2 font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow ${activeTab === 2 ? "bg-primary text-white" : "text-black dark:text-white"}`}
                        data-tab-number="2"
                        onClick={handleTabClick}
                    >
                        Booking
                    </button>
                    <button
                        className={`px-4 py-1 text-sm mt-2 mb-2 font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow ${activeTab === 3 ? "bg-primary text-white" : "text-black dark:text-white"}`}
                        data-tab-number="3"
                        onClick={handleTabClick}
                    >
                        Allotment
                    </button>
                    <button
                        className={`px-4 py-1 text-sm mt-2 mb-2 font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow  ${activeTab === 4 ? "bg-primary text-white" : " text-black dark:text-white"}`}
                        data-tab-number="4"
                        onClick={handleTabClick}
                    >
                        Cost & Offers
                    </button>
                    <button
                        className={`px-4 py-1 text-sm mt-2 mb-2 font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow  ${activeTab === 5 ? "bg-primary text-white" : " text-black dark:text-white"}`}
                        data-tab-number="5"
                        onClick={handleTabClick}
                    >
                        Doc Upload
                    </button>
                    <button
                        className={`px-4 py-1 text-sm mt-2 mb-2 font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow  ${activeTab === 6 ? "bg-primary text-white" : " text-black dark:text-white"}`}
                        data-tab-number="6"
                        onClick={handleTabClick}
                    >
                        Lost Sale/Cancellation
                    </button>
                </div>
            </div>

            <div>
                {activeTab === 1 && <FollowUp dse={CreatedOpstion} updateen={updateen} />}
                {activeTab === 2 && <Booking paymentMode={paymentMode} updateen={updateen} />}
                {activeTab === 3 && <Allotment />}
                {activeTab === 4 && <CostOffers updateen={updateen} />}
                {activeTab === 5 && <Docupload />}
                {activeTab === 6 && <LastSale updateen={updateen} />}
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}