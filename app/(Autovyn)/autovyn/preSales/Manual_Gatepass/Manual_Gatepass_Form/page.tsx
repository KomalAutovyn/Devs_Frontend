"use client";

import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { Checkbox } from "antd";
// import Fselect from "@/components/atoms/Fselect";
import Printout from "../Printout/page";
import { useReactToPrint } from "react-to-print";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useSearchParams } from "next/navigation";
import Pselect from "@/components/atoms/Pselect";
import { FaClipboardCheck } from "react-icons/fa";

export default function Page() {
    const user = useCurrentUser();
    const searchParams = useSearchParams();
    const UTD = searchParams.get("UTD");
    const [Variant, setVariant] = useState([])
    const [color, setColor] = useState([])
    const [TlOption, setTlOption] = useState([])
    const [Financiers, setFinanciers] = useState([]);
    const [Models, setModels] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [Vin, setVin] = useState(null)

    const [Cust_Disable, setCust_Disable] = useState(false)
    const [Chas_Disable, setChas_Disable] = useState(false)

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
    const intialdata = {
        getPassNO: null,
        CustDate: getCurrentDate(),
        RegNo: null,
        CustId: null,
        CustName: null,
        FatherName: null,
        Pin: null,
        Pan_No: null,
        Address: null,
        EW: false,
        CCP: false,
        MSR: false,
        MSSF: false,
        RTO: false,
        DRTO: false,
        EXCHANGE: false,
        FastagNO: null,
        Veh_Model: null,
        EngineNO: null,
        ChasNo: null,
        Modl_Var: null,
        Color: null,
        Executive: null,
        tl: null,
        FIN_NAME: null,
        Remark: null,
        Fastag: null,
        UTD: null,
        loc_code: user?.branch,
        CREATED_BY: user?.id
    }
    const [formData, setFormData] = useState(intialdata);

    const handleInputChange = (name: string, value: boolean | string) => {
        if (name == 'Vin_No') {
            setVin(value)
        } else {
            setFormData((prevData) => ({
                ...prevData,
                [name]: value,
            }));
        }
    };
    const DataSave = async () => {
        if (!formData?.CustName) {
            showSideAlert("Please Fill Customer Name", "warning");
            return;
        }

        if (!formData?.Pan_No) {
            showSideAlert("Please Fill Pan No", "warning");
            return;
        }

        if (!formData?.Pin) {
            showSideAlert("Please Fill PIN No", "warning");
            return;
        }

        if (!formData?.Address) {
            showSideAlert("Please Fill Address", "warning");
            return;
        }

        if (!formData.Veh_Model || formData?.Veh_Model.length > 10) {
            showSideAlert("Please Select vehicle model", "warning");
            return;
        }

        if (!formData?.Modl_Var || formData?.Modl_Var.length > 10) {
            showSideAlert("Please Select model variant", "warning");
            return;
        }

        if (!formData?.Color || formData?.Color.length > 10) {
            showSideAlert("Please Select color", "warning");
            return;
        }

        if (!formData?.Executive || formData?.Executive.length > 10) {
            showSideAlert("Please Select executive", "warning");
            return;
        }

        if (!formData?.tl || formData?.tl.length > 10) {
            showSideAlert("Please Select Tl name", "warning");
            return;
        }
        if (!formData?.FIN_NAME || formData?.FIN_NAME.length > 10) {
            showSideAlert("Please Select financier name", "warning");
            return;
        }

        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/getpass`,
                {
                    formData
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setFormData((prev) => ({
                ...prev,
                UTD: result.data.UTD
            }));
            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Data saved successfully.',
            });
            // findMaster()
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };
    const DataUpdate = async () => {
        if (!formData?.CustName) {
            showSideAlert("Please Fill Customer Name", "warning");
            return;
        }

        if (!formData?.Pan_No) {
            showSideAlert("Please Fill Pan No", "warning");
            return;
        }

        if (!formData?.Pin) {
            showSideAlert("Please Fill PIN No", "warning");
            return;
        }

        if (!formData?.Address) {
            showSideAlert("Please Fill Address", "warning");
            return;
        }

        if (!formData.Veh_Model || formData?.Veh_Model.length > 10) {
            showSideAlert("Please Select vehicle model", "warning");
            return;
        }

        if (!formData?.Modl_Var || formData?.Modl_Var.length > 10) {
            showSideAlert("Please Select model variant", "warning");
            return;
        }

        if (!formData?.Color || formData?.Color.length > 10) {
            showSideAlert("Please Select color", "warning");
            return;
        }

        if (!formData?.Executive || formData?.Executive.length > 10) {
            showSideAlert("Please Select executive", "warning");
            return;
        }

        if (!formData?.tl || formData?.tl.length > 10) {
            showSideAlert("Please Select Tl name", "warning");
            return;
        }

        if (!formData?.FIN_NAME || formData?.FIN_NAME.length > 10) {
            showSideAlert("Please Select financier name", "warning");
            return;
        }
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/getpass/update`,
                {
                    formData
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Data Update successfully.',
            });
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };
    const findcust = async () => {
        if (!Vin) {
            Swal.fire({
                icon: 'info',
                title: 'Vin',
                text: 'Kindly Enter Vin No',
            });
            return
        }
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/getpass/finddatabyvin`,
                {
                    Vin,
                    Location: user?.branch
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            const data = result.data
            setFormData((prev) => ({
                ...prev,
                ...data
                // Your updated fields here
            }));

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };
    useEffect(() => {
        findMaster()
    }, [UTD])

    const findMaster = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/getpass/findmaster`,
                {

                    loc_code: user?.branch
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setColor(result?.data?.color);
            setFinanciers(result?.data?.financer);
            setModels(result.data?.Models)
            setTlOption(result.data?.employee)
            if (!UTD) {
                setFormData((prevData) => ({
                    ...prevData,
                    getPassNO: result.data?.getpassno?.FullPassNumber || "",
                }));
            }

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };
    useEffect(() => {
        const findgetpass = async () => {
            try {
                const result = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/getpass/findgetpass`,
                    {
                        UTD: UTD,
                        // loc_code: user?.branch
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                setVariant(result.data.varient)
                setFormData(result.data.data)

            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        if (UTD) {
            findgetpass()
        }
    }, [UTD]);

    useEffect(() => {
        if (formData?.Veh_Model) {
            findvarient()
        }
    }, [formData?.Veh_Model])

    const findvarient = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/getpass/findvarient`,
                {

                    Veh_Model: formData.Veh_Model
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setVariant(result?.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };
    const findByCustId = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/getpass/findByCustId`,
                {

                    CustId: formData.CustId
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setIsLoading(false);
            const data = result.data
            if (data) {
                setFormData((prev) => ({
                    ...prev,
                    ...data
                    // Your updated fields here
                }));
                setCust_Disable(true)
            }
        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching data:", error);
        }finally{
            setIsLoading(false);
        }
    };
    const findByChassis = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/getpass/ChasNo`,
                {

                    ChasNo: formData.ChasNo
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            const data = result.data
            if (data) {
                setFormData((prev) => ({
                    ...prev,
                    ...data
                    // Your updated fields here
                }));
                setChas_Disable(true)
            }

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const CustomCheckbox = ({ id, label }: { id: string; label: string }) => (
        <label
            htmlFor={id}
            className={`hover:shadow-md w-full cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${formData[id]
                ? "text-[#1e40af] dark:bg-[#dbeafe]"
                : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                } h-8 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
        >
            <Checkbox
                id={id}
                checked={!!formData[id]}
                className="mr-2"
                name={id}
                onChange={() => handleInputChange(id, !formData[id])}
            />
            {label}
        </label>
    );


    const componentRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });

    const Refresh = () => {
        window.location.reload()
    }

    return (
        <div className="grid grid-cols-12 w-full">
            <div className="col-span-12 w-full  dark:bg-primary dark:bg-opacity-10 shadow-md rounded p-1">
            <div className="rounded-t bg-white mb-1 px-1 py-1 w-full dark:bg-dark rounded shadow">
                    <div className="flex flex-col sm:flex-row items-center justify-between">
                        <h1 className="flex gap-x-2 uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                            <FaClipboardCheck size={30} className="" title="Presale" />
                            Manual Gatepass
                        </h1>
                        <div className="mt-2 sm:mt-0">
                            {!formData.UTD && (
                                <Button className="ml-1" variant={"save"} onClick={DataSave}>Save </Button>
                            )}
                            {formData.UTD && (
                                <Button className="ml-1" variant={"update"} onClick={DataUpdate}>Update</Button>
                            )}
                            {formData.UTD && (
                                <Button className="ml-1" variant={"print"} onClick={handlePrint}> PrintOut </Button>
                            )}
                            <Button className="ml-1" variant={"outline"} onClick={Refresh}> Refresh </Button>
                            <Button className="ml-1" variant={"print"} onClick={() => window.history.back()}> Back </Button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-12  gap-1 p-2">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            height={"7"}
                            title="Enter Vin No"
                            type="text"
                            name="Vin_No"
                            value={Vin}
                            handleInputChange={handleInputChange}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Button className="ml-1" variant={"update"} onClick={findcust} className="mt-6 ">Click To Get Details</Button>
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-1 p-2">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            height={"7"}
                            title="Gatepass No"
                            type="text"
                            name="getPassNO"
                            value={formData.getPassNO}
                            handleInputChange={handleInputChange}
                            disabled
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            height={"7"}
                            title="Date"
                            type="date"
                            name="CustDate"
                            value={formData.CustDate}
                            disabled
                            handleInputChange={handleInputChange}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            height={"7"}
                            title="Registration No"
                            type="text"
                            name="RegNo"
                            value={formData.RegNo}
                            handleInputChange={handleInputChange}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2" >
                        <Ainput
                            height={"7"}
                            title="Customer Id"
                            type="text"
                            name="CustId"
                            value={formData.CustId}
                            handleInputChange={handleInputChange}

                        />
                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                            <Button className="ml-1" variant={"update"} onClick={findByCustId} className="mt-6 ">Find</Button>
                        </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            height={"7"}
                            title="Customer Name"
                            type="text"
                            handleInputChange={handleInputChange}
                            name="CustName"
                            value={formData.CustName}
                            disabled={Cust_Disable}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            height={"7"}
                            title="Father Name"
                            type="text"
                            handleInputChange={handleInputChange}
                            name="FatherName"
                            value={formData.FatherName}
                            disabled={Cust_Disable}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            height={"7"}
                            title="Pan No"
                            type="text"
                            handleInputChange={handleInputChange}
                            name="Pan_No"
                            value={formData.Pan_No}
                            disabled={Cust_Disable}
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            height={"7"}
                            title="PIN"
                            type="text"
                            handleInputChange={handleInputChange}
                            name="Pin"
                            value={formData.Pin}
                            disabled={Cust_Disable}

                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-12">
                        <Ainput
                            height={"7"}
                            title="Address"
                            type="text"
                            handleInputChange={handleInputChange}
                            name="Address"
                            value={formData.Address}
                            disabled={Cust_Disable}

                        />
                    </div>
                </div>

                <div className="grid grid-cols-12   w-full gap-1 ">
                    <div className="lg:col-span-12 md:col-span-12 col-span-12">
                        <div className="grid grid-cols-12 p-2 gap-1">
                            <div className="lg:col-span-3 sm:col-span-6 col-span-12 md:col-span-6  flex gap-x-2">
                                <Ainput
                                    height={"7"}
                                    title={"Chassis No."}
                                    type={"text"}
                                    name={"ChasNo"}
                                    value={formData.ChasNo}
                                    handleInputChange={handleInputChange}
                                    disabled={Chas_Disable}
                                />
                                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                                    <Button className="ml-1" variant={"update"} onClick={findByChassis} className="mt-6 ">Find</Button>
                                </div>
                            </div>
                            <div className="lg:col-span-3 sm:col-span-6 col-span-12 md:col-span-6">
                                <Ainput
                                    height={"7"}
                                    title={"Engine No."}
                                    type={"text"}
                                    name={"EngineNO"}
                                    value={formData?.EngineNO}
                                    handleInputChange={handleInputChange}
                                    disabled={Chas_Disable}


                                />
                            </div>

                            <div className="lg:col-span-3 col-span-12 md:col-span-12">
                                <Pselect
                                    h={"9"}
                                    title={"Vehicle Model"}
                                    option={Models}
                                    name={"Veh_Model"}
                                    initialValue={formData?.Veh_Model?.toString()}
                                    handleInputChange={handleInputChange}
                                    isDisabled={Chas_Disable}

                                />
                            </div>

                            <div className="lg:col-span-3 sm:col-span-6 col-span-12 md:col-span-6 ">
                                <Pselect
                                    h={"9"}
                                    title={"Model variant"}
                                    option={Variant}
                                    name={"Modl_Var"}
                                    initialValue={formData.Modl_Var}
                                    handleInputChange={handleInputChange}
                                    isDisabled={Chas_Disable}
                                />
                            </div>
                            <div className="lg:col-span-3 sm:col-span-6 col-span-12 md:col-span-6 ">
                                <Pselect
                                    h={"9"}
                                    title={"Color"}
                                    option={color}
                                    name={"Color"}
                                    initialValue={formData.Color}
                                    handleInputChange={handleInputChange}
                                    isDisabled={Chas_Disable}
                                />
                            </div>



                            <div className="lg:col-span-3 sm:col-span-6 col-span-12 md:col-span-6 ">
                                <Pselect
                                    h={"9"}
                                    title={"Executive"}
                                    option={TlOption}
                                    name={"Executive"}
                                    initialValue={formData.Executive}
                                    handleInputChange={handleInputChange}

                                />
                            </div>

                            <div className="lg:col-span-3 sm:col-span-6 col-span-12 md:col-span-6 ">
                                <Pselect
                                    h={"9"}
                                    title={"Tl Name"}
                                    option={TlOption}
                                    name={"tl"}
                                    initialValue={formData.tl}
                                    handleInputChange={handleInputChange}

                                />
                            </div>

                            <div className="lg:col-span-3 sm:col-span-6 col-span-12 md:col-span-6 ">
                                <Pselect
                                    title={"Financier Name"}
                                    name={"FIN_NAME"}
                                    option={Financiers}
                                    h={9}
                                    initialValue={formData.FIN_NAME?.toString()}
                                    handleInputChange={handleInputChange}

                                />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2">
                                <CustomCheckbox id="EW" label="EW" />
                                <CustomCheckbox id="CCP" label="CCP" />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2">
                                <CustomCheckbox id="MSR" label="MSR" />
                                <CustomCheckbox id="MSSF" label="MSSF" />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2">

                                <CustomCheckbox id="RTO" label="RTO" />
                                <CustomCheckbox id="DRTO" label="DRTO" />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2">
                                <CustomCheckbox id="EXCHANGE" label="EXCHANGE" />
                                <CustomCheckbox id="FastagNO" label="Fastag" />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2">
                                <CustomCheckbox id="ToolKit" label="Tool Kit" />
                                <CustomCheckbox id="Stepney" label="Stepney" />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2">
                                <CustomCheckbox id="JackRod" label="Jack & Jack Rod" />
                                <CustomCheckbox id="FirstKit" label="First Aid Kit" />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2">
                                <CustomCheckbox id="Reflector" label="Reflector" />
                                <CustomCheckbox id="FireExtin" label="Fire Extinguisher" />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2">
                                <CustomCheckbox id="Speakers" label="Speakers" />
                                <CustomCheckbox id="ParcelTray" label="Parcel Tray" />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 flex gap-x-2">
                                <CustomCheckbox id="StereoRemote" label="Stereo, Remote" />
                                <CustomCheckbox id="CNGKIT" label="CNG KIT" />
                            </div>
                            <div className="lg:col-span-12 sm:col-span-6 col-span-12 md:col-span-6 ">
                                <Ainput
                                    title={"Remark"}
                                    type={"text"}
                                    handleInputChange={handleInputChange}
                                    name={"Remark"}
                                    value={formData.Remark}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* hidden print:block */}
            <div className="hidden print:block" ref={componentRef}>
                <Printout saveUTD={formData.UTD}></Printout>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
}
