"use client"
import { useFormData } from "./Context/FormDataContext";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import CustomDatePicker from "../DateInput";

export default function CustomerCoplain() {
    const { formData, setFormData } = useFormData();

    const Source = [
        { value: "1", label: "Customer" },
        { value: "2", label: "Service Advisor" },
        { value: "3", label: "From Previous jo" },
        { value: "4", label: "Recommanded" },
    ]

    const Opening_Status = [
        { value: "1", label: "Customer Approved" },
        { value: "2", label: "Customer Refused" },
        { value: "3", label: "Part Not Available" },
        { value: "4", label: "Manpower Shortage" },
        { value: "5", label: "Facility Not Available" },
        { value: "6", label: "From Previous Jo" },
    ]
    const Closing_Status = [
        { value: "1", label: "Attended" },
        { value: "2", label: "Customer Refused" },
        { value: "3", label: "Part Not Available" },
        { value: "4", label: "Manpower Shortage" },
        { value: "5", label: "Facility Not Available" },
    ]


    const handleInputChange = (name: string, value: string) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    return (
        <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2  px-2 py-2">
            <div className="col-span-12 md:col-span-12 mt-1 lg:col-span-8">
                <div className="grid grid-cols-12 gap-x-2 gap-y-0">
                    <div className="col-span-12 md:col-span-6">
                        <Ainput
                            className="h-6"
                            title="Customer Complain "
                            type="Text"
                            name="CustomerComplain"
                            value={formData?.CustomerComplain}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 md:col-span-2 ">
                        <Eselect
                            h={6}
                            className="h-6"
                            title="Source"
                            option={Source || []}
                            name="Source"
                            initialValue={formData?.Source}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title="Opening Status"
                            option={Opening_Status || []}
                            name="Opening_Status"
                            initialValue={formData?.Opening_Status}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title="Closing Status"
                            option={Closing_Status || []}
                            name="Closing_Status"
                            initialValue={formData?.Closing_Status}
                            handleInputChange={handleInputChange}


                        />
                    </div>




                    <div className="col-span-12 md:col-span-6">
                        <Ainput
                            className="h-6"
                            title=""
                            type="Text"
                            name="CustomerComplainTwo"
                            value={formData?.CustomerComplainTwo}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 md:col-span-2 ">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Source || []}
                            name="SourceTwo"
                            initialValue={formData?.SourceTwo}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Opening_Status || []}
                            name="Opening_StatusTwo"
                            initialValue={formData?.Opening_StatusTwo}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Closing_Status || []}
                            name="Closing_StatusTwo"
                            initialValue={formData?.Closing_StatusTwo}
                            handleInputChange={handleInputChange}


                        />
                    </div>


                    <div className="col-span-12 md:col-span-6">
                        <Ainput
                            className="h-6"
                            title=""
                            type="Text"
                            name="CustomerComplainThree"
                            value={formData?.CustomerComplainThree}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 md:col-span-2 ">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Source || []}
                            name="SourceThree"
                            initialValue={formData?.SourceThree}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Opening_Status || []}
                            name="Opening_StatusThree"
                            initialValue={formData?.Opening_StatusThree}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Closing_Status || []}
                            name="Closing_StatusThree"
                            initialValue={formData?.Closing_StatusThree}
                            handleInputChange={handleInputChange}


                        />
                    </div>


                    <div className="col-span-12 md:col-span-6">
                        <Ainput
                            className="h-6"
                            title=""
                            type="Text"
                            name="CustomerComplainFour"
                            value={formData?.CustomerComplainFour}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 md:col-span-2 ">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Source || []}
                            name="SourceFour"
                            initialValue={formData?.SourceFour}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Opening_Status || []}
                            name="Opening_StatusFour"
                            initialValue={formData?.Opening_StatusFour}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Closing_Status || []}
                            name="Closing_StatusFour"
                            initialValue={formData?.Closing_StatusFour}
                            handleInputChange={handleInputChange}


                        />
                    </div>



                    <div className="col-span-12 md:col-span-6">
                        <Ainput
                            className="h-6"
                            title=""
                            type="Text"
                            name="CustomerComplainFive"
                            value={formData?.CustomerComplainFive}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 md:col-span-2 ">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Source || []}
                            name="SourceFive"
                            initialValue={formData?.SourceFive}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Opening_Status || []}
                            name="Opening_StatusFive"
                            initialValue={formData?.Opening_StatusFive}
                            handleInputChange={handleInputChange}


                        />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                        <Eselect
                            h={6}
                            className="h-6"
                            title=""
                            option={Closing_Status || []}
                            name="Closing_StatusFive"
                            initialValue={formData?.Closing_StatusFive}
                            handleInputChange={handleInputChange}


                        />
                    </div>
 

                </div>
            </div>

 



            <div className="col-span-12 md:col-span-12 lg:col-span-4">
                <div className="relative border border-dark dark:border-white rounded mt-2  py-2">
                    <div className="absolute -mt-4 left-4  bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                        Service History
                    </div>
                    <div className="grid grid-cols-12 p-1 gap-1 pt-4 px-2 ">
                        <div className="col-span-4 font-bold text-xs text-gray-700">Service</div>
                        <div className="col-span-4 font-bold text-xs text-gray-700">Kms/Hrs</div>
                        <div className="col-span-4 font-bold text-xs text-gray-700">Date</div>


                        <div className="col-span-4 font-bold text-xs text-gray-700">PDI Serv</div>
                        <div className="col-span-4">
                            <Ainput
                                className="h-6"
                                title=""
                                type="Text"
                                name="PdiServKms"
                                value={formData?.PdiServKms}
                                handleInputChange={handleInputChange}

                            />
                        </div>
                        <div className="col-span-4 font-bold text-xs text-gray-700">
                            <CustomDatePicker
                                className="h-6"
                                title=""
                                type="date"
                                name="PdiServDate"
                                value={formData?.PdiServDate}
                                handleInputChange={handleInputChange}

                            />
                        </div>


                        <div className="col-span-4 font-bold text-xs text-gray-700">Serv - I</div>
                        <div className="col-span-4">
                            <Ainput
                                className="h-6"
                                title=""
                                type="Text"
                                name="PdiServKmsI"
                                value={formData?.PdiServKmsI}
                                handleInputChange={handleInputChange}

                            />
                        </div>
                        <div className="col-span-4 font-bold text-xs text-gray-700">
                            <CustomDatePicker
                                className="h-6"
                                title=""
                                type="date"
                                name="PdiServDate"
                                value={formData?.PdiServDateI}
                                handleInputChange={handleInputChange}

                            />
                        </div>


                        <div className="col-span-4 font-bold text-xs text-gray-700">Serv - II</div>
                        <div className="col-span-4">
                            <Ainput
                                className="h-6"
                                title=""
                                type="Text"
                                name="PdiServKmsII"
                                value={formData?.PdiServKmsII}
                                handleInputChange={handleInputChange}

                            />
                        </div>
                        <div className="col-span-4 font-bold text-xs text-gray-700">
                            <CustomDatePicker
                                className="h-6"
                                title=""
                                type="date"
                                name="PdiServDate"
                                value={formData?.PdiServDateII}
                                handleInputChange={handleInputChange}

                            />
                        </div>


                        <div className="col-span-4 font-bold text-xs text-gray-700">Serv - III</div>
                        <div className="col-span-4">
                            <Ainput
                                className="h-6"
                                title=""
                                type="Text"
                                name="PdiServKmsIII"
                                value={formData?.PdiServKmsIII}
                                handleInputChange={handleInputChange}

                            />
                        </div>
                        <div className="col-span-4 font-bold text-xs text-gray-700">
                            <CustomDatePicker
                                className="h-6"
                                title=""
                                type="date"
                                name="PdiServDate"
                                value={formData?.PdiServDateIII}
                                handleInputChange={handleInputChange}

                            />
                        </div>



                        <div className="col-span-4 font-bold text-xs text-gray-700">Serv - IV</div>
                        <div className="col-span-4">
                            <Ainput
                                className="h-6"
                                title=""
                                type="Text"
                                name="PdiServKmsIV"
                                value={formData?.PdiServKmsIV}
                                handleInputChange={handleInputChange}

                            />
                        </div>
                        <div className="col-span-4 font-bold text-xs text-gray-700">
                            <CustomDatePicker
                                className="h-6"
                                title=""
                                type="date"
                                name="PdiServDate"
                                value={formData?.PdiServDateIV}
                                handleInputChange={handleInputChange}

                            />
                        </div>






                        <div className="col-span-4 font-bold text-xs text-gray-700">Serv - V</div>
                        <div className="col-span-4">
                            <Ainput
                                className="h-6"
                                title=""
                                type="Text"
                                name="PdiServKmsV"
                                value={formData?.PdiServKmsV}
                                handleInputChange={handleInputChange}

                            />
                        </div>
                        <div className="col-span-4 font-bold text-xs text-gray-700">
                            <CustomDatePicker
                                className="h-6"
                                title=""
                                type="date"
                                name="PdiServDate"
                                value={formData?.PdiServDateV}
                                handleInputChange={handleInputChange}

                            />
                        </div>


                        <div className="col-span-4 font-bold text-xs text-gray-700">Serv - VI</div>
                        <div className="col-span-4">
                            <Ainput
                                className="h-6"
                                title=""
                                type="Text"
                                name="PdiServKmsVI"
                                value={formData?.PdiServKmsVI}
                                handleInputChange={handleInputChange}

                            />
                        </div>
                        <div className="col-span-4 font-bold text-xs text-gray-700">
                            <CustomDatePicker
                                className="h-6"
                                title=""
                                type="date"
                                name="PdiServDate"
                                value={formData?.PdiServDateVI}
                                handleInputChange={handleInputChange}

                            />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
