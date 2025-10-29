"use client"
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import { useFormData } from "./Context/FormDataContext";
import SmallTitle from "@/components/atoms/smallTitle";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import Eselect from "@/components/atoms/Eselect";
import SelectSearch from "@/components/atoms/Select";


export default function Interview() {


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


    const interviewStatus1 = [
        { value: "1", label: "Accepted" },
        { value: "2", label: "Next Interview Needed" },
        { value: "3", label: "Rejected" }
    ]
    const interviewStatus2 = [
        { value: "1", label: "Accepted" },
        { value: "2", label: "Next Interview Needed" },
        { value: "3", label: "Rejected" }
    ]
    const interviewStatus3 = [
        { value: "1", label: "Accepted" },
        { value: "2", label: "Next Interview Needed" },
        { value: "3", label: "Rejected" }
    ]
    const interviewStatus4 = [
        { value: "1", label: "Accepted" },
        { value: "2", label: "Rejected" }
    ]

    const user = useCurrentUser();


    const [showSave1, setShowSave1] = useState(false)
    const [showSave2, setShowSave2] = useState(false)
    const [showSave3, setShowSave3] = useState(false)
    const [showSave4, setShowSave4] = useState(false)

    const [showSchedule1, setShowSchedule1] = useState(true)
    const [showSchedule2, setShowSchedule2] = useState(true)
    const [showSchedule3, setShowSchedule3] = useState(true)
    const [showSchedule4, setShowSchedule4] = useState(true)


    const { formData1, setFormData1 } = useFormData()
    const [empName, setEmpName] = useState([])


    const handleInputchange = (name: any, value: any) => {
        setFormData1(prevState => ({
            ...prevState,
            [name]: value
        }));
    };



    useEffect(() => {
        fetchDataEmpName();
    }, []);

    const fetchDataEmpName = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/allemployee`,
                {},
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            // console.log(response.data.data,"response.data.data")
            setEmpName(response.data.data);
        } catch (error) {
            console.error("Error:", error);
        }
    };


    useEffect(() => {
        if (formData1.INTR1BY && formData1.INTR1DATE && formData1.INTR1TIME) {
            setShowSave1(true);
            setShowSchedule1(false);
        } if (formData1.INTR1STATUS) {
            setShowSchedule1(true);
            setShowSave1(true);
        } else {
            setShowSave1(false);
            setShowSchedule1(true);
        }
    }, [formData1.INTR1BY, formData1.INTR1DATE, formData1.INTR1TIME, formData1.INTR1STATUS]);

    useEffect(() => {
        if (formData1.INTR2BY && formData1.INTR2DATE && formData1.INTR2TIME) {
            setShowSave2(true);
            setShowSchedule2(false);
        } if (formData1.INTR2STATUS) {
            setShowSchedule2(true);
            setShowSave2(true);
        } else {
            setShowSave2(false);
            setShowSchedule2(true);
        }
    }, [formData1.INTR2BY, formData1.INTR2DATE, formData1.INTR2TIME, formData1.INTR2STATUS]);

    useEffect(() => {
        if (formData1.INTR3BY && formData1.INTR3DATE && formData1.INTR3TIME) {
            setShowSave3(true);
            setShowSchedule3(false);
        } if (formData1.INTR3STATUS) {
            setShowSchedule3(true);
            setShowSave3(true);
        } else {
            setShowSave3(false);
            setShowSchedule3(true);
        }
    }, [formData1.INTR3BY, formData1.INTR3DATE, formData1.INTR3TIME, formData1.INTR3STATUS]);


    useEffect(() => {
        if (formData1.INTR4BY && formData1.INTR4DATE && formData1.INTR4TIME) {
            setShowSave4(true);
            setShowSchedule4(false);
        } if (formData1.INTR4STATUS) {
            setShowSchedule4(true);
            setShowSave4(true);
        } else {
            setShowSave4(false);
            setShowSchedule4(true);
        }
    }, [formData1.INTR4BY, formData1.INTR4DATE, formData1.INTR4TIME, formData1.INTR4STATUS]);




    const saveData1 = async () => {
        try {
            if (!formData1.INTR1BY) {
                showSideAlert("Interviewer 1 is missing", "warning");
                return;
            } if (!formData1.INTR1DATE) {
                showSideAlert("Interview date is missing", "warning");
                return;
            }
            if (!formData1.INTR1TIME) {
                showSideAlert("Interview time is missing", "warning");
                return;
            }
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/update1interview`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    INTR1BY: formData1.INTR1BY,
                    INTR1DATE: formData1.INTR1DATE,
                    INTR1TIME: formData1.INTR1TIME,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );


            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 1 details Updated successfully:',
            });
            setShowSchedule1(false)
        } catch (error) {
            console.error("Error:", error);
        }
    };
    const saveData2 = async () => {
        try {
            if (!formData1.INTR2BY) {
                showSideAlert("Interviewer 2 is missing", "warning");
                return;
            } if (!formData1.INTR2DATE) {
                showSideAlert("Interview date is missing", "warning");
                return;
            }
            if (!formData1.INTR2TIME) {
                showSideAlert("Interview time is missing", "warning");
                return;
            }

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/update2interview`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    INTR2BY: formData1.INTR2BY,
                    INTR2DATE: formData1.INTR2DATE,
                    INTR2TIME: formData1.INTR2TIME,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 2 details Updated successfully:',
            });
            setShowSchedule2(false)
        } catch (error) {
            console.error("Error:", error);
        }
    };
    const saveData3 = async () => {
        try {
            if (!formData1.INTR3BY) {
                showSideAlert("Interviewer 3 is missing", "warning");
                return;
            } if (!formData1.INTR3DATE) {
                showSideAlert("Interview date is missing", "warning");
                return;
            }
            if (!formData1.INTR3TIME) {
                showSideAlert("Interview time is missing", "warning");
                return;
            }
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/update3interview`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    INTR3BY: formData1.INTR3BY,
                    INTR3DATE: formData1.INTR3DATE,
                    INTR3TIME: formData1.INTR3TIME,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 3 details Updated successfully:',
            });
            setShowSchedule3(false)
        } catch (error) {
            console.error("Error:", error);
        }
    };
    const saveData4 = async () => {
        try {
            if (!formData1.INTR4BY) {
                showSideAlert("Interviewer 4 is missing", "warning");
                return;

            } if (!formData1.INTR4DATE) {
                showSideAlert("Interview date is missing", "warning");
                return;
            }
            if (!formData1.INTR4TIME) {
                showSideAlert("Interview time is missing", "warning");
                return;
            }
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/update4interview`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    INTR4BY: formData1.INTR4BY,
                    INTR4DATE: formData1.INTR4DATE,
                    INTR4TIME: formData1.INTR4TIME,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 4 details Updated successfully:',
            });
            setShowSchedule4(false)
        } catch (error) {
            console.error("Error:", error);
        }
    };





    const schedule1 = async () => {
        try {
            if (!formData1.INTR1BY) {
                showSideAlert("Interviewer 1 is missing", "warning");
                return;

            } if (!formData1.INTR1DATE) {
                showSideAlert("Interview date is missing", "warning");
                return;
            }
            if (!formData1.INTR1TIME) {
                showSideAlert("Interview time is missing", "warning");
                return;
            }
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/Schedule1interview`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    INTR1BY: formData1.INTR1BY,
                    INTR1DATE: formData1.INTR1DATE,
                    INTR1TIME: formData1.INTR1TIME,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(response,"response")
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 1 Updated successfully:',
            });
            // setShowSchedule(false)
        } catch (error) {
            console.error("Error:", error);
        }
    };
    const schedule2 = async () => {
        try {
            if (!formData1.INTR2BY) {
                showSideAlert("Interviewer 2 is missing", "warning");
                return;

            } if (!formData1.INTR2DATE) {
                showSideAlert("Interview date is missing", "warning");
                return;
            }
            if (!formData1.INTR2TIME) {
                showSideAlert("Interview time is missing", "warning");
                return;
            }
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/Schedule2interview`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    INTR2BY: formData1.INTR2BY,
                    INTR2DATE: formData1.INTR2DATE,
                    INTR2TIME: formData1.INTR2TIME,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 2 Updated successfully:',
            });
        } catch (error) {
            console.error("Error:", error);
        }
    };
    const schedule3 = async () => {
        try {
            if (!formData1.INTR3BY) {
                showSideAlert("Interviewer 3 is missing", "warning");
                return;

            } if (!formData1.INTR3DATE) {
                showSideAlert("Interview date is missing", "warning");
                return;
            }
            if (!formData1.INTR3TIME) {
                showSideAlert("Interview time is missing", "warning");
                return;
            }
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/Schedule3interview`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    INTR3BY: formData1.INTR3BY,
                    INTR3DATE: formData1.INTR3DATE,
                    INTR3TIME: formData1.INTR3TIME,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 3 Updated successfully:',
            });
            // setShowSchedule(false)
        } catch (error) {
            console.error("Error:", error);
        }
    };
    const schedule4 = async () => {
        try {
            if (!formData1.INTR4BY) {
                showSideAlert("Interviewer 4 is missing", "warning");
                return;

            } if (!formData1.INTR4DATE) {
                showSideAlert("Interview date is missing", "warning");
                return;
            }
            if (!formData1.INTR4TIME) {
                showSideAlert("Interview time is missing", "warning");
                return;
            }
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/Schedule4interview`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    INTR4BY: formData1.INTR4BY,
                    INTR4DATE: formData1.INTR4DATE,
                    INTR4TIME: formData1.INTR4TIME,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 4 Updated successfully:',
            });
            // setShowSchedule(false)
        } catch (error) {
            console.error("Error:", error);
        }
    };


    function getTimeForInput(isoString) {
        const date = new Date(isoString);
        const hours = String(date.getUTCHours()).padStart(2, '0');
        const minutes = String(date.getUTCMinutes()).padStart(2, '0');
        return `${hours}:${minutes}`;
    }

    return <>
        <div className="pb-1 mt-1 mb-2">
            <div className="grid grid-cols-12 gap-2">
                <div className="col-span-4   w-full  h-[270px] overflow-y-scroll  px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">
                    <div>
                        SR. NO.:- {formData1.TRAN_ID || ""}
                    </div>
                    <div>
                        Application Date:- {formData1.APPLICATION_DATE1 || ""}
                    </div>
                    <div>
                        Name:- {formData1.NAME || ""}
                    </div>
                    <div>
                        Gender:- {formData1.GENDER || ""}
                    </div>
                    <div>
                        Date of Birth:- {formData1.DOB1 || ""}
                    </div>
                    <div>
                        Email:- {formData1.EMAIL || ""}
                    </div>
                    <div>
                        Mobile:- {formData1.MOB_NO || ""}
                    </div>
                    <div>
                        WhatsApp No:- {formData1.WHATSAPP_NO || ""}
                    </div>
                    <div>
                        Address:- {formData1.ADDRESS || ""}
                    </div>
                    <div>
                        Pincode:- {formData1.PINCODE || ""}
                    </div>
                    <div>
                        State:- {formData1.STATE1 || ""}
                    </div>
                    <div>
                        City:- {formData1.CITY1 || ""}
                    </div>
                    <div>
                        Designation:- {formData1.DESIGNATION || ""}
                    </div>
                    <div>
                        Location:- {formData1.LOC_CODE1 || ""}
                    </div>
                    <div>
                        Highest Qualification:- {formData1.HIGH_QUAL || ""}
                    </div>
                    <div>
                        Passing Percentage:- {formData1.PASSING_PER || ""}
                    </div>
                    <div>
                        Years of Experience:- {formData1.EXP_IN_YEAR || ""}
                    </div>
                    <div>
                        Aadhar Number:- {formData1.AADHAR_NO || ""}
                    </div>
                    <div>
                        Current CTC:- {formData1.CURRENT_CTC || ""}
                    </div>
                    <div>
                        Father's Name:- {formData1.FATHERS_NAME || ""}
                    </div>
                    <div>
                        Mother's Name:- {formData1.MOTHERS_NAME || ""}
                    </div>
                    <div>
                        Date of Marriage:- {formData1.DOM1 || ""}
                    </div>
                    <div>
                        Religion:- {formData1.RELIGION || ""}
                    </div>
                    <div>
                        STATUS:- {formData1.INT_STATUS || ""}
                    </div>
                </div>
                <div className="col-span-12 sm:col-span-6  md:col-span-4 lg:col-span-3 xl:col-span-2 w-full h-[270px]  px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">
                    <div className="mb-2 sm:mb-0">
                        <Eselect
                            h={"9"}
                            initialValue={formData1.INTR1BY}
                            option={empName}
                            title="Interviewer 1"
                            name="INTR1BY"
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2 sm:mb-0">
                        <Ainput
                            title="date"
                            name={"INTR1DATE"}
                            type="date"
                            value={formData1.INTR1DATE}
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2 sm:mb-0">
                        <Ainput
                            title="time"
                            name="INTR1TIME"
                            type="time"
                            value={formData1?.INTR1TIME}
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row items-center sm:items-end mt-2 justify-between">
                        <Button variant="save" className="mb-2 sm:mb-0" onClick={schedule1} disabled={showSchedule1}>schedule</Button>
                        <div>
                            <Button variant="update" onClick={saveData1} disabled={showSave1}>save</Button>
                        </div>
                    </div>
                    <SelectSearch
                        selectedValue={formData1.INTR1STATUS?.toString()}
                        options={interviewStatus1}
                        title="Interview status:"
                        name={"INTR1STATUS"}
                        handleInputChange={handleInputchange}
                    />
                </div>

                <div className="col-span-12 sm:col-span-6  md:col-span-4 lg:col-span-3 xl:col-span-2 w-full  px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">
                    <div className="mb-2 sm:mb-0" >
                        <Eselect
                            h={"9"}
                            initialValue={formData1.INTR2BY}
                            option={empName}
                            title="Interviewer 2"
                            name="INTR2BY"
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2 sm:mb-0">
                        <Ainput
                            title="date"
                            name={"INTR2DATE"}
                            type="date"
                            value={formData1.INTR2DATE}
                            handleInputChange={handleInputchange}

                        />
                    </div>
                    <div className="mb-2 sm:mb-0">
                        <Ainput
                            title="time"
                            name="INTR2TIME"
                            type="time"
                            value={getTimeForInput(formData1?.INTR2TIME)}
                            handleInputChange={handleInputchange}

                        />
                    </div>
                    <div className="flex flex-col sm:flex-row items-center sm:items-end mt-2 justify-between">
                        <Button variant={"save"} onClick={schedule2} disabled={showSchedule2}>schedule</Button>
                        <div className="">
                            <Button variant={'update'} onClick={saveData2} disabled={showSave2} >save</Button>
                        </div>
                    </div>

                    <SelectSearch
                        selectedValue={formData1.INTR2STATUS?.toString()}
                        options={interviewStatus2}
                        title={'Interview status:'}
                        name={"INTR2STATUS"}
                        handleInputChange={handleInputchange}
                    />



                </div>
                <div className="col-span-12 sm:col-span-6  md:col-span-4 lg:col-span-3 xl:col-span-2 w-full  px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">

                    <div className="mb-2 sm:mb-0">
                        <Eselect
                            h={"9"}
                            initialValue={formData1.INTR3BY}
                            option={empName}
                            title="Interviewer 3"
                            name="INTR3BY"
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2 sm:mb-0" >
                        <Ainput
                            title="date"
                            name={"INTR3DATE"}
                            type="date"
                            value={formData1.INTR3DATE}
                            handleInputChange={handleInputchange}

                        />
                    </div>
                    <div className="mb-2 sm:mb-0" >
                        <Ainput
                            title="time"
                            name="INTR3TIME"
                            type="time"
                            value={formData1?.INTR3TIME}

                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row  items-center sm:items-end mt-2 justify-between">
                        <Button variant={"save"} onClick={schedule3} disabled={showSchedule3}>schedule</Button>
                        <div className="">
                            <Button variant={'update'} onClick={saveData3} disabled={showSave3}>save</Button>
                        </div>
                    </div>
                    <SelectSearch
                        selectedValue={formData1.INTR3STATUS?.toString()}
                        options={interviewStatus3}
                        title={'Interview status:'}
                        name={"INTR3STATUS"}
                        handleInputChange={handleInputchange}
                    />
                </div>
                <div className="col-span-12 sm:col-span-6  md:col-span-4 lg:col-span-3 xl:col-span-2 w-full  px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">
                    <div className="mb-2 sm:mb-0">
                        <Eselect
                            h={"9"}
                            initialValue={formData1.INTR4BY}
                            option={empName}
                            title="Interviewer 4"
                            name="INTR4BY"
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2 sm:mb-0">
                        <Ainput
                            title="date"
                            name={"INTR4DATE"}
                            type="date"
                            value={formData1.INTR4DATE}
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div >
                        <Ainput
                            title="time"
                            name="INTR4TIME"
                            type="time"
                            value={formData1.INTR4TIME}
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row items-center sm:items-end mt-2 justify-between">
                        <Button variant={"save"} onClick={schedule4} disabled={showSchedule4}>schedule</Button>
                        <div className="">
                            <Button variant={'update'} onClick={saveData4} disabled={showSave4}>save</Button>
                        </div>
                    </div>
                    <SelectSearch
                        selectedValue={formData1.INTR4STATUS?.toString()}
                        options={interviewStatus4}
                        title={'Interview status:'}
                        name={'INTR4STATUS'}
                        handleInputChange={handleInputchange}
                    />
                </div>
            </div>
        </div>
    </>
}


