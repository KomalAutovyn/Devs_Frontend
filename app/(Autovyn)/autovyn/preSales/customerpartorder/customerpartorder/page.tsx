"use client";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState, useRef } from "react";
import DataTable from "@/components/Templates/Datatable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { EButton } from "@/components/atoms/Ebutton";
import SmallTitle from "@/components/atoms/smallTitle";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import { useToast } from "@/components/ui/use-toast";
import { useReactToPrint } from "react-to-print";
import Image from "next/image";
import FileViewer from "@/components/atoms/Fileviewer";
import { FaRegFilePdf } from "react-icons/fa";
import { useRouter, useSearchParams } from "next/navigation";
// import Printpage from "./gatePassPrint";
import ATextArea from "@/components/atoms/textArea";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { FcCheckmark } from "react-icons/fc";
import XsTitle from "@/components/atoms/xsTitle";
import LottieAnimation from "@/components/atoms/LottieAnimation";
import { useFormData } from "../Context/FormDataContext";
function showSideAlert(message, type) {
    const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 5000,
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
export default function Page() {
    const user = useCurrentUser();
    const searchParams = useSearchParams();
    const UTDID = searchParams.get("UTD");
    const [tabledata, setTabledata] = useState([]);
    const {formData,setFormData}=useFormData()
 



    // const [formData, setFormData] = useState({
    //     UTD: "",
    //     TRAN_ID: "",
    //     VEHREGNO: "",
    //     CHASS_NO: "",
    //     MOD_GRP: "",
    //     MOD_NAME:"",
    //     CUST_NAME: "",
    //     MOBILE: "",
    //     EMAIL: "",
    //     PART_DESC:"",
    //     QTY: "",
    //     PRIORITY: "",
    //     CUST_ADV_PYMT:"",
    //     EXP_DELV_DATE: "",
    //     PART_NO: "",
    //     DMS_PART_NO:"",
    //     DMS_PART_DATE: "",
    //     Created_by: user?.name,
    //     Id: user?.id,
    //     LOC_CODE: user?.branch,
    // });
    const { toast } = useToast();

    const [insComp, setinsComp] = useState([]);
    const [ModlGrp, setModlGrp] = useState([]);
    const [ModlName, setModlName] = useState([]);
    const [windowshow1, setWindowshow1] = useState(false);
    const [windowshow2, setWindowshow2] = useState(false);
    const [sign1, setSign1] = useState("+");
    const [sign2, setSign2] = useState("+");
    

    const [isClicked, setIsClicked] = useState(false);
    const [GUID, setGUID] = useState(null);
    const [UTD, setUTD] = useState(null);
    const [isLoading, setIsLoading] = useState(false);






    const handleInputChange = (name: any, value: any) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const PRIORITY = [
        { value: "1", label: "Low" },
        { value: "2", label: "Medium" },
        { value: "3", label: "High" },
    ]










    const windowbutton1 = () => {
        setWindowshow1(!windowshow1);
        if (windowshow1 == false) {
            setSign1("-");
        } else {
            setSign1("+");
        }
    };
    
    const windowbutton2 = () => {
        setWindowshow2(!windowshow2);
        if (windowshow2 == false) {
            setSign2("-");
        } else {
            setSign2("+");
        }
    };

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/Service/FindMasterBodyShop`,
            {
              LOC_CODE:user?.branch,
            },
            {
              headers: {
                compcode: user?.Comp_Code,name:user?.name,
              },
            }
          );
          setModlGrp(response.data?.data?.ModlGrp);
        } catch (error) {
          if (axios.isAxiosError(error)) {
            console.error('Axios error:', error.message);
          } else {
            console.error('Unexpected error:', error);
          }
        }
      };


    const fetchModlName = async () => {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Service/FIndModlVar`,
          {
            MOD_GRP: formData.MOD_GRP,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setModlName(response.data?.MOD_NAME);
      };
      useEffect(() => {
        fetchModlName();
      }, [formData.MOD_GRP]);


    const handlesave = async () => {
        setIsLoading(true);

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/pot_cust/savepotcust`,
                { formData },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }

            );
            // console.log(response, "savepotcust");
            refresh()
            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Data Save successfully.",
            });
        } catch (error) {
            console.log(error, "error");

        }
    };



    const updateapi = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/pot_cust/updatepotcust`,
                {
                  formData
                },
                {
                    headers: { compcode: user?.Comp_Code,name:user?.name},
                }
            );
            refresh()
            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Data update successfully.",
            });
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
          }
    };


    const refresh=()=>{
    setFormData({
    UTD: "",
    flag:false,
    TRAN_ID: "",
    VEHREGNO: "",
    CHASS_NO: "",
    MOD_GRP: "",
    MOD_NAME:"",
    CUST_NAME: "",
    MOBILE: "",
    EMAIL: "",
    PART_DESC:"",
    QTY: "",
    PRIORITY: "",
    CUST_ADV_PYMT:"",
    EXP_DELV_DATE: "",
    PART_NO: "",
    DMS_PART_NO:"",
    DMS_PART_DATE: "",
    ORDER_STATUS:"",
    LAST_STATUS_UP_ON:""
    })}




    const router = useRouter()
const back=()=>{
    router.replace("/autovyn/service/customerpartorder/customerpartview");
}

    return (
        <main className="grid grid-cols-12 w-full">
            <div className="col-span-12 xl:col-span-12">
                <div className="p-2">
                    <div className="animate-pulse-2s  rounded-t bg-white dark:bg-dark mb-0 px-6 w-full ">
                        <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                            <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                                customer part order tracking
                            </h1>
                            <div className="flex flex-wrap gap-4">
                                <Button variant={"update"} onClick={handlesave}
                                disabled={formData.flag}>
                                    Save
                                </Button>
                                <Button
                                    variant={"save"} onClick={refresh} >
                                    refresh
                                </Button>
                               
                                <Button
                                    variant={"print"} onClick={back} >
                                    Back
                                </Button>
                             

                            </div>
                        </div>
                    </div>
                    <div className="col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow animate-pulse-1s">
                        <div className="w-full  p-2">
                            <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                                <div className="col-span-12 md:col-span-3">
                                    <div className="p-1">
                                        <Ainput
                                            title={"Vehicle Registration No."}
                                            type={"text"}
                                            name={"VEHREGNO"}
                                            value={formData.VEHREGNO}
                                            handleInputChange={handleInputChange}
                                          
                                            required={true}
                                        />
                                    </div>
                                </div>
                                <div className="col-span-12 md:col-span-3">
                                    <div className="p-1">
                                        <Ainput
                                            title={"Chassis No."}
                                            type={"text"}
                                            name={"CHASS_NO"}
                                            value={formData.CHASS_NO}
                                            handleInputChange={handleInputChange}
                                            // redlabel="*"
                                            required={true}
                                        />
                                    </div>
                                </div>

                                <div className="col-span-12 md:col-span-3">
                                    <div className="p-1">
                                        <Eselect
                                            title={"Model Group"}
                                            name={"MOD_GRP"}
                                            option={ModlGrp}
                                            initialValue={formData.MOD_GRP?.toString()}
                                            handleInputChange={handleInputChange}
                                            h={9}
                                            // redlabel="*"
                                            required={true}
                                        />
                                    </div>
                                </div>
                                <div className="col-span-12 md:col-span-3">
                                    <div className="p-1">
                                        <Eselect
                                            title={"Model Name"}
                                            name={"MOD_NAME"}
                                            option={ModlName}
                                            h={9}
                                            initialValue={formData.MOD_NAME?.toString()}
                                            handleInputChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
                        <p className="block uppercase  bg-white dark:bg-dark  text-sm font-bold mb-1 p-1 h-9">
                            {""}
                            Customer Details
                        </p>
                        {/* {windowshow && ( */}
                        <div className="animate-pulse-1s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                            <div className="w-full  p-2">
                                <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                                    <div className="col-span-12 md:col-span-3">
                                        <div className="p-1">
                                            <Ainput
                                                title={"Customer Name"}
                                                type={"text"}
                                                name={"CUST_NAME"}
                                                value={formData.CUST_NAME}
                                                handleInputChange={handleInputChange}
                                                // redlabel="*"
                                                required={true}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-12 md:col-span-3">
                                        <div className="p-1">
                                            <Ainput
                                                title={"Mobile No."}
                                                type={"text"}
                                                name={"MOBILE"}
                                                value={formData.MOBILE}
                                                handleInputChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-12 md:col-span-3">
                                        <div className="p-1">
                                            <Ainput
                                                title={"Email-ID"}
                                                type={"text"}
                                                name={"EMAIL"}
                                                value={formData.EMAIL}
                                                handleInputChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-12 md:col-span-3">
                                        <div className="p-1">
                                            <Ainput
                                                title={"Part Description"}
                                                type={"text"}
                                                name={"PART_DESC"}
                                                value={formData.PART_DESC}
                                                handleInputChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="col-span-12 md:col-span-3">
                                        <div className="p-1">
                                            <Ainput
                                                title={"Quantity"}
                                                type={"number"}
                                                name={"QTY"}
                                                value={formData.QTY}
                                                handleInputChange={handleInputChange}
                                                // redlabel="*"
                                                required={true}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-12 md:col-span-3">
                                        <div className="p-1">
                                            <Eselect
                                                title={"priority"}
                                                name={"PRIORITY"}
                                                option={PRIORITY}
                                                initialValue={formData.PRIORITY?.toString()}
                                                handleInputChange={handleInputChange}

                                                h={9}

                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-12 md:col-span-3">
                                        <div className="p-1">
                                            <Ainput
                                                title={"Customer Advance Payment"}
                                                type={"number"}
                                                name={"CUST_ADV_PYMT"}
                                                value={formData.CUST_ADV_PYMT}
                                                handleInputChange={handleInputChange}
                                                required={true}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-12 md:col-span-3">
                                        <div className="p-1">
                                            <Ainput
                                                title={"Expected Delivery Date"}
                                                type={"date"}
                                                name={"EXP_DELV_DATE"}
                                                value={formData.EXP_DELV_DATE?.split('T')[0]}
                                                handleInputChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                        {/* )} */}
                    </div>
                    <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
                        <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
                            <EButton
                                variant={"save"}
                                onClick={windowbutton1}
                                className="mr-2"
                            >
                                {sign1}
                            </EButton>{" "}
                            {""}
                            Part Manager
                        </p>
                        {windowshow1 && (
                            <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                                <div className="w-full  p-2">
                                    <div className="grid grid-cols-12 md:grid-cols-12 gap-2">


                                    <div className="col-span-12 md:col-span-3">
                                            <div className="p-1">
                                                <Ainput
                                                    title={"Part Number"}
                                                    type={"text"}
                                                    name={"PART_NO"}
                                                    value={formData.PART_NO}
                                                    handleInputChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-span-12 md:col-span-3">
                                            <div className="p-1">
                                                <Ainput
                                                    title={"Dms Parts Order Number"}
                                                    type={"text"}
                                                    name={"DMS_PART_NO"}
                                                    value={formData.DMS_PART_NO}
                                                    handleInputChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-span-12 md:col-span-3">
                                            <div className="p-1">
                                                <Ainput
                                                    title={"Dms Parts Order Date"}
                                                    type={"date"}
                                                    name={"DMS_PART_DATE"}
                                                    value={formData.DMS_PART_DATE?.split('T')[0]}
                                                    handleInputChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-span-12 md:col-span-3">
                                            <div className="p-1 mt-6">
                                      
                                                <Button variant={"save"} onClick={updateapi}
                                                disabled={!formData.flag}>
                                                    Update
                                                </Button>
                                            </div>
                                        </div>
                                         
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
                        <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
                            <EButton
                                variant={"save"}
                                onClick={windowbutton2}
                                className="mr-2"
                            >
                                {sign2}
                            </EButton>{" "}
                            {""}
                             Order Status 
                        </p>
                        {windowshow2 && (
                            <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                                <div className="w-full  p-2">
                                    <div className="grid grid-cols-12 md:grid-cols-12 gap-2">


                                    <div className="col-span-12 md:col-span-3">
                                            <div className="p-1">
                                                <Ainput
                                                    title={"Order Status"}
                                                    type={"text"}
                                                    disabled={true}
                                                    name={"ORDER_STATUS"}
                                                    value={formData.ORDER_STATUS}
                                                    handleInputChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-span-12 md:col-span-3">
                                            <div className="p-1">
                                                <Ainput
                                                    title={"Last Status Updated On"}
                                                    type={"date"}
                                                    disabled={true}
                                                    name={"LAST_STATUS_UP_ON"}
                                                    value={formData.LAST_STATUS_UP_ON}
                                                    handleInputChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                     
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>


            <HashloaderComponent isLoading={isClicked} />
        </main>
    );
}
