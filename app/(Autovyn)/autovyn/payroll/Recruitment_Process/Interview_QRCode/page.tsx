"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import SelectSearch from "@/components/atoms/Select";
import axios from "axios";
import { useQRCode } from 'next-qrcode';
import randomstring from 'randomstring';
import { useRouter } from "next/navigation";
import Swal from 'sweetalert2';
import { useReactToPrint } from 'react-to-print';
import ImageA from '@/components/atoms/Image';
import { FaUsers } from 'react-icons/fa';
import { Button } from '@/components/ui/button';

export default function QRCode() {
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

    const user = useCurrentUser();
    const { Image } = useQRCode();
    const [name, setName] = useState('');
    const router = useRouter();
    const [company, setCompany] = useState({});
    const [democarfatch, setDemocarfatch] = useState({});
    const [Desg_Applying, setDesg_Applying] = useState([]);
    const [Branch_Applying, setBranch_Applying] = useState([]);
    const [formData, setFormData] = useState({
        LOC_CODE: "",
        DESIGNATION: "",
    });
    const [qrCodeLink, setQrCodeLink] = useState('');
    useEffect(() => {
        Master();
    }, []);

    const Master = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/candreg`,
                null,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    }
                }
            );
            setDesg_Applying(response.data.desg);
            setBranch_Applying(response.data.location);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const handleInputChange = (name: any, value: any) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const generateCode = () => {
        if (!formData.LOC_CODE || !formData.DESIGNATION) {
            showSideAlert("Please select both location and designation","warning");
            return;
        }
        const token = randomstring.generate(7);
        const dynamicLink = `https://erp.autovyn.com/autovyn/payroll/Recruitment_Process/Candidate_Registratio_Form?loc_code=${formData.LOC_CODE}&designation=${formData.DESIGNATION}&compcode=${user?.Comp_Code}&token=${token}&timestamp=${Date.now()}&authToken=${user?.authToken}`;
        setQrCodeLink(dynamicLink);
    };

    useEffect(() => {
        const filteredArray = Branch_Applying?.filter(obj => obj.value == formData?.LOC_CODE);
        setName(filteredArray[0]?.label);
    }, [formData?.LOC_CODE]);

    const componentRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });



     useEffect(()=>{
        printapi()
     },[])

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
            console.log(result,"hhh");
            
            setCompany(result.data.company[0]);
            setDemocarfatch(result.data.DemoCarFetch[0]);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };


    const handlePrintWithAPI =  () => {
        if (!qrCodeLink) {
            showSideAlert('Please Generate Code And Print Page...', 'warning');
            return;
        }
        handlePrint();
    };



    return (
        <>
            <div>
                <div className='grid grid-cols-12 mt-6'>
                    <div className='col-span-3'></div>
                    <div className='col-span-5 w-full h-auto p-2 shadow-signUp rounded-md dark:bg-primary dark:bg-opacity-10'>
                        <div className='col-span-12'>
                            <div className="flex flex-col sm:flex-row items-center justify-between shadow-sm bg-white dark:bg-primary py-2">
                                {/* <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0 " >
                                       <FaUsers size={34} title="Payroll" />
                                    QRcode Scan
                                </h1> */}

                                <div className="flex items-center justify-start  px-2 md:col-span-3  ">
                                    <div  >
                                        <FaUsers size={34} title="Payroll" />
                                    </div>
                                    <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                                        QRcode Scan
                                    </h1>
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        variant={"save"}
                                        onClick={handlePrintWithAPI}
                                        className="flex ms-auto"
                                    >
                                        Print
                                    </Button>
                                    <Button
                                        variant={"print"}
                                        onClick={() => {
                                            history.back()
                                        }}
                                        className="flex ms-auto"
                                    >
                                        Back
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className='col-span-6'>
                            <SelectSearch
                                title="Location"
                                name="LOC_CODE"
                                options={Branch_Applying}
                                selectedValue={formData.LOC_CODE}
                                handleInputChange={handleInputChange}
                            />
                        </div>
                        <div className='col-span-6'>
                            <SelectSearch
                                title="Designation"
                                name="DESIGNATION"
                                options={Desg_Applying}
                                selectedValue={formData.DESIGNATION}
                                handleInputChange={handleInputChange}
                            />
                        </div>
                        <div className='col-span-6 flex justify-center mt-2'>
                            {qrCodeLink && (
                                <div>
                                    <Image
                                        text={qrCodeLink}
                                        options={{
                                            type: 'image/jpeg',
                                            quality: 1,
                                            errorCorrectionLevel: 'M',
                                            margin: 1,
                                            scale: 4,
                                            width: 280,
                                            color: {
                                                dark: '#000',
                                                light: '#FFFFFF',
                                            },
                                        }}
                                    />
                                    <div className="mt-4 text-center">
                                        <p><strong>Location:-</strong> {name}</p>
                                        <p><strong>Designation:-</strong>{formData.DESIGNATION}</p>
                                        <p><strong>Generated on:</strong> {new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true })}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className='col-span-4 mt-2 flex justify-center'>
                            <AButton color="primary" text="Generate Code" type="button" onClick={generateCode} />
                        </div>
                    </div>
                    <div className='col-span-4'></div>
                    <div className="hidden print:block" ref={componentRef}>
                        <div className="grid grid-cols-12 justify-between ml-8 mr-8 mt-6">
                            <div className="col-span-2 flex justify-center"><ImageA alt="image" src="/logo.png" height={80} width={100} /></div>
                            <div className="col-span-8 ">
                                <p className="flex justify-center uppercase text-base font-bold text-center ">{company.Comp_Name}</p>
                                <p className="flex justify-center uppercase text-base font-bold text-center -mt-1">{company.Godw_Name}</p>
                                <p className="flex justify-center uppercase text-base font-bold text-center -mt-1">{company.Godw_Add1}</p>
                                <p className="flex justify-center uppercase text-base font-bold text-center -mt-1">{company.Godw_Add2}</p>
                            </div>
                            <div className="col-span-2 flex justify-center"><ImageA alt="image" src="/logo.png" height={80} width={100} /></div>
                        </div>
                        <div className="grid grid-cols-12 justify-between ml-8 mr-8 ">
                            <div className="col-span-3 text-base font-semibold mt-2">PAN NO.:{company.PAN_No}</div>
                            <div className="col-span-6 flex justify-center text-2xl font-bold uppercase mt-1">qrcode Slip</div>
                            <div className="col-span-3 text-base font-semibold mt-2">GST:{company.GST_No}</div>
                            <div className="col-span-12"><hr className="mt-4"></hr></div>
                        </div>
                        <div className="grid grid-cols-12 justify-center ml-8 mr-8">
                            <div className="col-span-12 ml-10 ">
                                <p className="text-base font-semibold mt-1">Location:- {name}</p>
                                <p className="text-base font-semibold">Designation:- {formData.DESIGNATION}</p>
                                <p className="text-base font-semibold">Generated on:- {new Date().toLocaleString()}</p>
                            </div>
                            <div className="col-span-6 flex justify-end"></div>
                            <div className="col-span-12"><hr className="mt-4" /></div>
                        </div>
                        <div className="grid grid-cols-12 ml-8 mr-8 mt-1">
                            <div className="col-span-12">
                                <p className="text-base font-semibold mt-1">Printed By:-{user?.name}</p>
                                <p className="text-base font-semibold flex">Description:- {"Detailed description about the QR code and its purpose goes here."}</p>
                            </div>
                            <div className="col-span-6 text-xl font-semibold ml-4"></div>
                            <div className="col-span-12 mt-2"><hr className="opacity-10 mt-1"></hr></div>
                        </div>
                        <div className="grid grid-cols-12 mt-2 ml-8 mr-8">
                            <div className="col-span-12 flex justify-center">
                                {qrCodeLink && (
                                    <Image
                                        text={qrCodeLink}
                                        options={{
                                            type: 'image/jpeg',
                                            quality: 1,
                                            errorCorrectionLevel: 'M',
                                            margin: 1,
                                            scale: 4,
                                            width: 400,
                                            color: {
                                                dark: '#000',
                                                light: '#FFFFFF',
                                            },
                                        }}
                                    />
                                )}
                            </div>
                            <div className="col-span-4 text-base font-semibold flex justify-center mt-16">Customer Signature</div>
                            <div className="col-span-4 text-base font-semibold flex justify-center mt-16">SM Signature</div>
                            <div className="col-span-4 text-base font-semibold flex justify-center mt-16">GM Signature</div>
                            <div className="col-span-12"><hr className="opacity-10 mt-6"></hr></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}