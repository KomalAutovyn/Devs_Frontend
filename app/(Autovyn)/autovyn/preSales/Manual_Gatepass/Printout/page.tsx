"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from "next/navigation";

export default function Printout({ saveUTD }) {
    const user = useCurrentUser();
    const [company, setCompany] = useState({});
    // const [democarfatch, setDemocarfatch] = useState({});
    const searchParams = useSearchParams();
    const [compLogo, setCompLogo] = useState(null)
    const [MarutiLogo, setMarutiLogo] = useState(null)

    useEffect(() => {
        fetchCompLogoAndMarutiLogo();
    }, []);


    const fetchCompLogoAndMarutiLogo = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getMarutiLogoAndCompLogo`,
                {
                    multi_loc: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(result, "fetchCompLogoAndMarutiLogo");
            setCompLogo(result.data.complogo)
            setMarutiLogo(result.data.MarutilogoImg)

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };


    useEffect(() => {
        printapi();
    }, []);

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
            console.log(result, "printHeader");
            setCompany(result.data.company[0]);
            // setDemocarfatch(result.data.DemoCarFetch[0]);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const [Data, setData] = useState({
        getPassNO: "",
        CustDate: "",
        RegNo: "",
        CustId: "",
        CustName: "",
        FatherName: "",
        Pin: "",
        Pan_No: "",
        Address: "",
        EW: false,
        CCP: false,
        MSR: false,
        MSSF: false,
        RTO: false,
        DRTO: false,
        EXCHANGE: false,
        FastagNO: "",
        Veh_Model: "",
        EngineNO: "",
        ChasNo: "",
        Modl_Var: "",
        Color: "",
        Executive: "",
        tl: "",
        FIN_NAME: "",
        Remark: "",
        ToolKit: "",
        Stepney: "",
        JackRod: "",
        FirstKit: "",
        Reflector: "",
        FireExtin: "",
        Speakers: "",
        ParcelTray: "",
        StereoRemote: "",
        CNGKIT: "",
        Fastag: "",
        UTD: null,
        loc_code: user?.branch,
        CREATED_BY: user?.id
    })
    const UTD = searchParams.get("UTD") || saveUTD;
    useEffect(() => {
        const findgetpass = async () => {
            try {
                const result = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/getpass/findgetpassprint`,
                    {
                        UTD: UTD,
                        // loc_code: user?.branch
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                )
                setData(result.data)
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        if (UTD) {
            findgetpass();
        }
    }, [UTD]);


    return (
        <>
            <div className="grid grid-cols-12 border-2 border-black m-4">
                {/* Header */}
               <div className="col-span-12 p-2">
                    <div className="grid grid-cols-12">
                        <div className="col-span-4 flex items-center">
                            <Image
                                src={compLogo || "/logo.png"}
                                alt="company logo"
                                className="object-contain"
                                width={80} // Increased the width
                                height={60} // Increased the height
                            />

                        </div>
                        <div className="col-span-4 flex justify-center items-center">
                            <p className="uppercase text-base font-bold text-[20px] -mt-3">Gatepass</p>
                        </div>
                        <div className="col-span-4 flex justify-end">
                            <div className="h-full w-30 flex"> {/* Increased the width */}
                                <Image
                                    src={MarutiLogo || "/maruti.png"}
                                    alt="company logo"
                                    className="object-contain"
                                    width={180} // Increased the width
                                    height={120} // Increased the height
                                />
                            

                            </div>
                        </div>
                    </div>
                </div>

                {/* Company Title */}
                <div className="col-span-12 flex justify-center">
                    <p className="uppercase font-bold text-[22px] text-center -mt-4">{company.Comp_Name}</p>
                </div>
                <div className="col-span-12 text-center text-sm">
                    <p>{company?.Godw_Add1}</p>
                    <p>{company?.Godw_Add2}</p>
                </div>

                {/* Subheader */}
                <div className="col-span-12 text-center font-bold text-lg mt-2 uppercase">
                    <p>Department Stock Yard</p>
                </div>

                {/* Gatepass Details */}
                <div className="col-span-12 grid grid-cols-12 border-t border-black mt-2">
                    <div className="col-span-4 p-2 flex">
                        <p className='font-bold flex'>Gatepass No.: <p className='text-exit ml-1'> {Data.getPassNO}</p> </p>
                    </div>
                    <div className="col-span-4 text-center p-2">
                        <p className='font-bold '>Date:  {new Date(Data.CustDate).toLocaleDateString('en-GB')}</p>
                    </div>
                    <div className="col-span-4 text-right p-2">
                        {Data.RegNo &&
                            <p className='font-bold'>Reg. No.: {Data.RegNo}</p>
                        }
                    </div>
                </div>

                {/* Customer Details Section */}
                <div className="col-span-12 grid grid-cols-12 border-t border-black p-4">
                    <div className="col-span-5">
                        <div className='grid grid-cols-12'>
                            <div className='col-span-12 -mt-2 uppercase font-bold'>Customer Details:</div>
                            <div className='col-span-4'>Customer Id</div>
                            <div className='col-span-1'>:</div>
                            <div className='col-span-7'>{Data.CustId}</div>

                            <div className='col-span-4'>Name</div>
                            <div className='col-span-1'>:</div>
                            <div className='col-span-7'>{Data.CustName}</div>

                            <div className='col-span-4'>Father Name</div>
                            <div className='col-span-1'>:</div>
                            <div className='col-span-7'>{Data.FatherName}</div>

                            <div className='col-span-4'>Address</div>
                            <div className='col-span-1'>:</div>
                            <div className='col-span-7'>{Data.Address}</div>

                            <div className='col-span-4'>PIN</div>
                            <div className='col-span-1'>:</div>
                            <div className='col-span-7'>{Data.Pin}</div>

                            <div className='col-span-4'>PAN No.</div>
                            <div className='col-span-1'>:</div>
                            <div className='col-span-7'>{Data.Pan_No}</div>

                            <div className="col-span-4">E.W.</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.EW ? "YES" : "NO"}</div>

                            <div className="col-span-4">CCP</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.CCP ? "YES" : "NO"}</div>

                            <div className="col-span-4">MSR</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.MSR ? "YES" : "NO"}</div>

                            <div className="col-span-4">MSSF</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.MSSF ? "YES" : "NO"}</div>

                            <div className="col-span-4">RTO</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.RTO ? "YES" : "NO"}</div>

                            <div className="col-span-4">DRTO</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.DRTO ? "YES" : "NO"}</div>

                            <div className="col-span-4">Exchange</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.EXCHANGE ? "YES" : "NO"}</div>

                            <div className="col-span-4">Fastag</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.FastagNO ? "YES" : "NO"}</div>
                        </div>
                    </div>
                    <div className="col-span-7">
                        <div className='grid grid-cols-12'>
                            <div className="col-span-4">Vehicle Model</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.Veh_Model}</div>

                            <div className="col-span-4">Engine No.</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.EngineNO}</div>

                            <div className="col-span-4">Chassis No.</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.ChasNo}</div>

                            <div className="col-span-4">Model Variant</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7 text-[14px]">{Data.Modl_Var}</div>

                            <div className="col-span-4">Color</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.Color}</div>

                            <div className="col-span-4">Executive</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7 text-[14px]">{Data.Executive}</div>

                            <div className="col-span-4 font-bold">TL Name</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.tl}</div>

                            <div className="col-span-4 font-bold">Financier Name</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.FIN_NAME}</div>

                            <div className="col-span-4 font-bold">Remarks</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.Remark}</div>


                            <div className="col-span-4 ">1. Tool Kit</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.ToolKit ? 'Yes' : 'No'}</div>

                            <div className="col-span-4 ">2. Stepney</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.Stepney ? 'Yes' : 'No'}</div>

                            <div className="col-span-4 ">3. Jack & Jack Rod</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.JackRod ? 'Yes' : 'No'}</div>

                            <div className="col-span-4 ">4. First Aid Kit</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.FirstKit ? 'Yes' : 'No'}</div>

                            <div className="col-span-4 ">5. Reflector</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.Reflector ? 'Yes' : 'No'}</div>

                            <div className="col-span-4 ">6. Fire Extinguisher</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.FireExtin ? 'Yes' : 'No'}</div>

                            <div className="col-span-4 ">7. Speakers</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.Speakers ? 'Yes' : 'No'}</div>

                            <div className="col-span-4 ">8. Parcel Tray</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.ParcelTray ? 'Yes' : 'No'}</div>

                            <div className="col-span-4 ">9. Stereo, Remote</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.StereoRemote ? 'Yes' : 'No'}</div>

                            <div className="col-span-4 ">10. CNG KIT</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7">{Data.CNGKIT ? 'Yes' : 'No'}</div>

                        </div>
                    </div>
                    <p className='col-span-12'>Vehicle Received in good condition.</p>
                </div>
                <div className="col-span-12 grid grid-cols-12 border-t whitespace-nowrap text-ellipsis border-black mt-2 text-xs">
                    <div className="col-span-2 text-center p-0.5 border-r pt-14">
                        <p className='whitespace-nowrap text-ellipsis'>RM Signature</p>
                    </div>
                    <div className="col-span-2 text-center p-1 border-r pt-14">
                        <p className='whitespace-nowrap text-ellipsis'>Name & DSE Sign.</p>
                    </div>
                    <div className="col-span-2 text-center p-1 border-r pt-14">
                        <p className='whitespace-nowrap text-ellipsis'>Accounts Signature</p>
                    </div>
                    <div className="col-span-2 text-center p-1 border-r pt-14">
                        <p className='whitespace-nowrap text-ellipsis'>Sign. Guard</p>
                    </div>
                    <div className="col-span-2 text-center p-1 border-r pt-14">
                        <p className='whitespace-nowrap text-ellipsis'>Authorised Signatory</p>
                    </div>
                    <div className="col-span-2 text-center p-1  pt-14">
                        <p className='whitespace-nowrap text-ellipsis'>Customer Signature</p>
                    </div>
                </div>
            </div>



        </>
    )
}


