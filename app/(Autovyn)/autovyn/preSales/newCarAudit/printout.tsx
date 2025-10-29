"use client"
import { useQRCode } from 'next-qrcode';
import React from 'react';

const Printout = ({ qrCodeLink, carDetails, printPosition }) => {
    // Determine Tailwind classes for positioning based on printPosition prop
    console.log(carDetails)
    const { Image } = useQRCode();

    return (
        <div className='max-w-[794px] mx-auto bg-white'>
            <div className='grid grid-cols-12 gap-2 p-5 h-full'>
                <div className='col-span-6 min-h-[530px]'>
                    {printPosition['1'] == 1 ? (
                        <div className='border border-dashed p-3'>
                            <div>
                                <h3 className="text-xl font-semibold">Car Details</h3>
                                {[
                                    { label: "VIN", value: carDetails.VIN },
                                    { label: "Modl_Name", value: carDetails.Modl_Name },
                                    { label: "Modl_Code", value: carDetails.Modl_Code },
                                    { label: "Modl_Clr", value: carDetails.Modl_Clr },
                                ].map((item, index) => (
                                    <div key={index} className="col-span-12 xl:col-span-6 md:col-span-6 text-start flex">
                                        <span className="w-1/4 font-semibold">{item.label}</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className={`w-9/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 flex justify-center">
                                {qrCodeLink && (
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
                                )}

                            </div>
                        </div>
                    ) : (<>
                    </>)}
                </div>
                <div className='col-span-6 min-h-[530px]'>
                    {printPosition['2'] == 1 ? (
                        <div className='border border-dashed p-3'>
                            <div>
                                <h3 className="text-xl font-semibold">Car Details</h3>
                                {[
                                    { label: "VIN", value: carDetails.VIN },
                                    { label: "Modl_Name", value: carDetails.Modl_Name },
                                    { label: "Modl_Code", value: carDetails.Modl_Code },
                                    { label: "Modl_Clr", value: carDetails.Modl_Clr },
                                ].map((item, index) => (
                                    <div key={index} className="col-span-12 xl:col-span-6 md:col-span-6 text-start flex">
                                        <span className="w-1/4 font-semibold">{item.label}</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className={`w-9/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 flex justify-center">
                                {qrCodeLink && (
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
                                )}

                            </div>
                        </div>
                    ) : (<>
                    </>)}
                </div>
                <div className='col-span-6 min-h-[530px]'>
                    {printPosition['3'] == 1 ? (
                        <div className='border border-dashed p-3'>
                            <div>
                                <h3 className="text-xl font-semibold">Car Details</h3>
                                {[
                                    { label: "VIN", value: carDetails.VIN },
                                    { label: "Modl_Name", value: carDetails.Modl_Name },
                                    { label: "Modl_Code", value: carDetails.Modl_Code },
                                    { label: "Modl_Clr", value: carDetails.Modl_Clr },
                                ].map((item, index) => (
                                    <div key={index} className="col-span-12 xl:col-span-6 md:col-span-6 text-start flex">
                                        <span className="w-1/4 font-semibold">{item.label}</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className={`w-9/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 flex justify-center">
                                {qrCodeLink && (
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
                                )}

                            </div>
                        </div>
                    ) : (<>
                    </>)}
                </div>
                <div className='col-span-6 min-h-[530px]'>
                    {printPosition[4] == 1 ? (
                        <div className='border border-dashed p-3'>
                            <div>
                                <h3 className="text-xl font-semibold">Car Details</h3>
                                {[
                                    { label: "VIN", value: carDetails.VIN },
                                    { label: "Modl_Name", value: carDetails.Modl_Name },
                                    { label: "Modl_Code", value: carDetails.Modl_Code },
                                    { label: "Modl_Clr", value: carDetails.Modl_Clr },
                                ].map((item, index) => (
                                    <div key={index} className="col-span-12 xl:col-span-6 md:col-span-6 text-start flex">
                                        <span className="w-1/4 font-semibold">{item.label}</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className={`w-9/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 flex justify-center">
                                {qrCodeLink && (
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
                                )}

                            </div>
                        </div>
                    ) : (<>
                    </>)}
                </div>

            </div>

        </div>
    );
};

export default Printout;
