"use client"
import Einput from "@/components/atoms/Einput";
import { Button } from "@/components/ui/button";
import SmallTitle from "@/components/atoms/smallTitle";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import Eselect from "@/components/atoms/Eselect";

import { useRouter } from "next/navigation";
import { useReactToPrint } from "react-to-print";
import Printout from "../printout";
import AButton from "@/components/atoms/Buttton";
import ATextArea from "@/components/atoms/textArea";
import { useFormData } from "../Context/FormDataContext";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog2";
import Ainput from "@/components/atoms/Input";
import HashloaderComponent from "@/components/Templates/hashloader";
import HindiPrintout from "../hindiPrint";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";



export default function Interviewscheduling() {

    const router = useRouter();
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
    const todayOneMonthBackDate = getCurrentDate(1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    useEffect(() => {
        setFormData1(prevState => ({
            ...prevState,
            CURRENTJOINDATE: currentDate
        }));
    }, [])

    const religionMapping = {
        "1": "Hindu",
        "2": "Muslim",
        "3": "Sikh",
        "4": "Christian",
        "5": "Jain",
        "6": "Buddhist",
        "7": "Persians",
    };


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
    const [resetSchedule1, setResetSchedule1] = useState(true)
    const [resetSchedule2, setResetSchedule2] = useState(true)
    const [resetSchedule3, setResetSchedule3] = useState(true)
    const [resetSchedule4, setResetSchedule4] = useState(true)
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [locationnoption, setlocationnoption] = useState([]);
    const [divisionoption, setDivisionoption] = useState([]);
    const [EMPLOYEEDESIGNATIONoption, setEMPLOYEEDESIGNATIONoption] = useState([]);
    const [SalRegionoption, setSalRegionoption] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const { formData1, setFormData1 } = useFormData()
    const [empName, setEmpName] = useState([])

    const handleInputchange = (name: any, value: any) => {
        setFormData1(prevState => ({
            ...prevState,
            [name]: value
        }));
    };


    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/interview/findMasters`,
                    {},
                    {
                        headers: {
                            compcode: user?.Comp_Code, name: user?.name,
                        },
                    }
                );

                const masters = response.data.data;
                console.log(masters, "masters");
                setDivisionoption(masters.DIVISION);
                setEMPLOYEEDESIGNATIONoption(masters.EMPLOYEEDESIGNATION);
                setlocationnoption(masters.LOCATION);
                setSalRegionoption(masters.Sal_Region);
            } catch (error) {
                console.error("Error fetching data:", error);

            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);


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
                        compcode: user?.Comp_Code, name: user?.name,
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
        if (formData1.INT_STATUS == '101' || formData1.INT_STATUS == '102' || formData1.INT_STATUS == '103' || formData1.INT_STATUS == '104') {
            setShowSave1(true);
            setShowSchedule1(true);
            setResetSchedule1(true);
            return;
        }
        if (formData1.INTR1BY && formData1.INTR1DATE && formData1.INTR1TIME) {
            setShowSave1(true);
            setShowSchedule1(true);
            setResetSchedule1(false);
        }
        if (formData1.INTR1STATUS) {
            setShowSchedule1(true);
            setShowSave1(true);
            setResetSchedule1(true);
        }
    }, []);

    useEffect(() => {
        if (formData1.INT_STATUS == '101' || formData1.INT_STATUS == '102' || formData1.INT_STATUS == '103' || formData1.INT_STATUS == '104') {
            setShowSave2(true);
            setShowSchedule2(true);
            setResetSchedule2(true);
            return;
        }
        if (formData1.INTR1STATUS) {
            if (formData1.INTR2BY && formData1.INTR2DATE && formData1.INTR2TIME) {
                setShowSave2(true);
                setShowSchedule2(true);
                setResetSchedule2(false);
            }
            if (formData1.INTR2STATUS) {
                setShowSchedule2(true);
                setShowSave2(true);
                setResetSchedule2(true);
            }
        } else {
            setShowSave2(true);
            setShowSchedule2(true);
            setResetSchedule2(true);
        }
    }, []);

    useEffect(() => {
        if (formData1.INT_STATUS == '101' || formData1.INT_STATUS == '102' || formData1.INT_STATUS == '103' || formData1.INT_STATUS == '104') {
            setShowSave3(true);
            setShowSchedule3(true);
            setResetSchedule3(true);
            return;
        }
        if (formData1.INTR2STATUS) {
            if (formData1.INTR3BY && formData1.INTR3DATE && formData1.INTR3TIME) {
                setShowSave3(true);
                setShowSchedule3(true);
                setResetSchedule3(false);
            }
            if (formData1.INTR3STATUS) {
                setShowSchedule3(true);
                setShowSave3(true);
                setResetSchedule3(true);
            }
        } else {
            setShowSave3(true);
            setShowSchedule3(true);
            setResetSchedule3(true);
        }
    }, []);

    useEffect(() => {
        if (formData1.INT_STATUS == '101' || formData1.INT_STATUS == '102' || formData1.INT_STATUS == '103' || formData1.INT_STATUS == '104') {
            setShowSave4(true);
            setShowSchedule4(true);
            setResetSchedule4(true);
            return;
        }
        if (formData1.INTR3STATUS) {
            if (formData1.INTR4BY && formData1.INTR4DATE && formData1.INTR4TIME) {
                setShowSave4(true);
                setShowSchedule4(true);
                setResetSchedule4(false);

            }
            if (formData1.INTR4STATUS) {
                setShowSchedule4(true);
                setShowSave4(true);
                setResetSchedule4(true);

            }
        } else {
            setShowSave4(true);
            setShowSchedule4(true);
            setResetSchedule4(true);
        }

    }, []);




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
            setIsLoading(true);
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
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );

            setIsLoading(false);
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 1 details Updated successfully:',
            });
            setShowSchedule1(false)
            setShowSave1(true)
        } catch (error) {
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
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
            setIsLoading(true);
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
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setIsLoading(false);

            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 2 details Updated successfully:',
            });
            setShowSchedule2(false)
            setShowSave2(true)
        } catch (error) {
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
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
            setIsLoading(true);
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
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setIsLoading(false);
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 3 details Updated successfully:',
            });
            setShowSchedule3(false)
            setShowSave3(true)
        } catch (error) {
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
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
            setIsLoading(true);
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
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setIsLoading(false);
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 4 details Updated successfully:',
            });
            setShowSchedule4(false)
            setShowSave4(true)
        } catch (error) {
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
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
            setIsLoading(true);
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
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setIsLoading(false);
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 1 Updated successfully:',
            });
            setShowSchedule1(true)
            setResetSchedule1(false)
        } catch (error) {
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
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
            setIsLoading(true);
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
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setIsLoading(false);
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 2 Updated successfully:',
            });
            setShowSchedule2(true)
            setResetSchedule2(false)

        } catch (error) {
            setIsLoading(false);
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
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
            setIsLoading(true);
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
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setIsLoading(false);
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 3 Updated successfully:',
            });
            setShowSchedule3(true)
            setResetSchedule3(false)
            // setShowSchedule(false)
        } catch (error) {
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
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
            setIsLoading(true);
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
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setIsLoading(false);
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Interview 4 Updated successfully:',
            });
            setShowSchedule4(true)
            setResetSchedule4(false)
            // setShowSchedule(false)
        } catch (error) {
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
        }
    };


    const formatTimeToHHMM = (timeString: string) => {
        if (!timeString) return '';

        try {

            const date = new Date(timeString);
            if (isNaN(date.getTime())) {
                console.error("Invalid date format:", timeString);
                return '';
            }
            const hours = date.getUTCHours().toString().padStart(2, '0');
            const minutes = date.getUTCMinutes().toString().padStart(2, '0');

            return `${hours}:${minutes}`;
        } catch (error) {
            console.error("Error formatting time:", error);
            return '';
        }
    };

    const componentRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });

    const componentRef1 = useRef();

    const handlePrinthindi = useReactToPrint({
        content: () => componentRef1.current,
    });
    const selectapi = async () => {
        try {
            if (!formData1.HR_REASON) {
                showSideAlert("Please fill out the Reason", "warning");
                return;
            }
            setIsLoading(true);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/finallyselectedbyhr`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    HR_REASON: formData1.HR_REASON,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(response)
            setIsLoading(false);
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Candidate Selected successfully',
            });
            setFormData1(prevState => ({
                ...prevState,
                INT_STATUS: '101'
            }));
        } catch (error) {
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
        }
    };

    const rejectapi = async () => {
        try {
            if (!formData1.HR_REASON) {
                showSideAlert("Please fill out the Reason", "warning");
                return;
            }
            setIsLoading(true);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/finallyrejectedbyhr`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    HR_REASON: formData1.HR_REASON,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(response)
            setIsLoading(false);
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Candidate Rejected successfully',
            });
            router.push("/autovyn/payroll/interview/shortlistapplication");
        } catch (error) {
            console.error("Error:", error);
        }finally {
            setIsLoading(false);
        }
    };


    const createempmaster = async () => {
        try {
            if (!formData1.CURRENTJOINDATE) {
                showSideAlert("Please fill out the joining Date", "warning");
                return;
            }
            if (!formData1.LOC_CODE) {
                showSideAlert("Please fill out the Location", "warning");
                return;
            }
            if (!formData1.DESIGNATION) {
                showSideAlert("Please fill out the Designation", "warning");
                return;
            }
            if (!formData1.DIVISION) {
                showSideAlert("Please fill out the Department", "warning");
                return;
            }
            if (!formData1.Sal_Region) {
                showSideAlert("Please fill out the Region", "warning");
                return;
            }
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/createempmaster`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    Sal_Region: formData1?.Sal_Region,
                    DIVISION: formData1?.DIVISION,
                    EMPLOYEEDESIGNATION: formData1?.DESIGNATION,
                    LOCATION: formData1?.LOC_CODE,
                    CURRENTJOINDATE: formData1?.CURRENTJOINDATE,
                    EMPCODE: formData1?.EMPCODE
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setIsModalVisible(false);
            setFormData1(prevState => ({
                ...prevState,
                INT_STATUS: '103'
            }));
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Employee Created  successfully',
            });
            // console.log(response,"responseAAAAAAAAAAAAAAAAAAA")
            router.push(`/autovyn/payroll/Master/Employee_Master?UTD=${formData1.EMPCODE}`);
        } catch (error) {
            console.error("Error:", error);
            setIsModalVisible(false);
            if (error?.response?.data?.status == false) {
                Swal.fire({
                    icon: 'warning',
                    title: "warning",
                    text: 'Employee code already exists',
                });
            }
        }
    };

    const RemovefromEmployeeMaster = async () => {
        try {
            // if (!formData1.HR_REASON) {
            //     showSideAlert("Please fill out the Reason", "warning");
            //     return;
            // }
            console.log(formData1, "formdata")
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/removefromempmaster`,
                {
                    TRAN_ID: formData1.TRAN_ID,
                    empcode: formData1.EMPCODE,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(response)
            Swal.fire({
                icon: 'success',
                title: "Success",
                text: 'Candidate Remove From Employee Master successfully',
            });
            router.push("/autovyn/payroll/interview/shortlistapplication");
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const handleModalOk = () => {
        setIsModalVisible(false);
    };

    const getmaxno = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/getmaxemployeeno`,
                {
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(response?.data?.maxEmpCode, "maxno")
            const a = response?.data?.maxEmpCode;
            setFormData1(prevState => ({
                ...prevState,
                EMPCODE: a
            }));
        } catch (error) {
            console.error("Error:", error);
        }
    };




    const modelopen = () => {
        getmaxno();
        setIsModalVisible(true);
    }

    // const [resetState , setResetState] = useState(null)

    const handleReset = (reset) => {
        console.log(reset);

        if (reset === 'reset1') {
            setFormData1(prev => ({
                ...prev,
                INTR1BY: null,
                INTR1DATE: null,
                INTR1TIME: null,
            }));
            setResetSchedule1(true)
            setShowSave1(false)
        }

        if (reset === 'reset2') {
            setFormData1(prev => ({
                ...prev,
                INTR2BY: null,
                INTR2DATE: null,
                INTR2TIME: null,
            }));
            setResetSchedule2(true)
            setShowSave2(false)
        }

        if (reset === 'reset3') {
            setFormData1(prev => ({
                ...prev,
                INTR3BY: null,
                INTR3DATE: null,
                INTR3TIME: null,
            }));
            setResetSchedule3(true)
            setShowSave3(false)


        }

        if (reset === 'reset4') {
            setFormData1(prev => ({
                ...prev,
                INTR4BY: null,
                INTR4DATE: null,
                INTR4TIME: null,
            }));
            setResetSchedule4(true)
            setShowSave4(false)


        }

    };




    return <>
        <div className="pb-1 mt-1 mb-2">
            <div className="grid grid-cols-12 gap-2">
                <div className="col-span-12 ">
                    <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                        <div className="md:flex sm:flex  items-center justify-between">
                            <div className="md:text-xl sm:text-base md:flex text font-bold uppercase">
                            <div className="flex">
                                    <FaUsers size={34} className="mt-1" title="Payroll" />
                                    <MediumTitle text="Interview Scheduling" />
                                </div>
                            </div>
                            {formData1.INT_STATUS == "103" && <div className="md:text-xl sm:text-base  md:flex text font-bold uppercase">
                                <span className="text-green">Employee Code : {formData1?.EMPCODE}</span>
                            </div>}
                            <div className="">
                                <Button size={"default"} variant={"print"} onClick={() => { history.back() }} className="mr-3">Back</Button>
                                <Button size={"default"} variant={"save"} onClick={handlePrint} className="mr-3">English Print</Button>
                                <Button size={"default"} variant={"update"} onClick={handlePrinthindi} className="mr-3">Hindi print</Button>
                     

                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-span-12 w-full overflow-y-scroll px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp  ">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-1 p-1">
                        {[
                            { label: 'SR. NO.', value: formData1.TRAN_ID },
                            { label: 'Name', value: formData1.NAME },
                            { label: 'App. Date', value: formData1.APPLICATION_DATE1 },
                            { label: 'Gender', value: formData1.GENDER },
                            { label: 'DOB', value: formData1.DOB1 },
                            { label: 'Email', value: formData1.EMAIL },
                            { label: 'Mobile', value: formData1.MOB_NO },
                            { label: 'WhatsApp No', value: formData1.WHATSAPP_NO },
                            { label: 'Address', value: formData1.ADDRESS },
                            // { label: 'Pincode', value: formData1.PINCODE },
                            { label: 'State', value: formData1.STATE1 },
                            { label: 'City', value: formData1.CITY1 },
                            { label: 'Designation', value: formData1.DESIGNATION },
                            { label: 'Location', value: formData1.LOC_CODE1 },
                            { label: 'Qualification', value: formData1.HIGH_QUAL },
                            { label: 'Percentage', value: formData1.PASSING_PER },
                            { label: 'Experience (yr)', value: formData1.EXP_IN_YEAR },
                            { label: 'Aadhar No.', value: formData1.AADHAR_NO },
                            { label: 'Current CTC', value: formData1.CURRENT_CTC },
                            { label: "Father's Name", value: formData1.FATHERS_NAME },
                            { label: "Mother's Name", value: formData1.MOTHERS_NAME },
                            { label: 'Religion', value: religionMapping[formData1?.RELIGION?.trim()] || null, },

                        ].map(({ label, value }, index) => (
                            <div key={index} className="flex items-center">
                                <div className="w-1/3 md:w-1/4 font-bold">{label}</div>
                                <div className="w-1/12 text-center">:</div>
                                <div className="w-2/3 ">{value || ''}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-6 w-full    px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp pb-1">
                    <div className="mb-2 sm:mb-0">
                        <Eselect
                            h={"7"}
                            initialValue={formData1.INTR1BY}
                            option={empName}
                            title="Interviewer 1"
                            name="INTR1BY"
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2  sm:mb-0">
                        <Einput
                            title="date"
                            name={"INTR1DATE"}
                            type="date"
                            value={formData1.INTR1DATE}
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2 sm:mb-0">
                        <Einput
                            title="time"
                            name="INTR1TIME"
                            type="time"
                            value={formatTimeToHHMM(formData1?.INTR1TIME) || ""}
                            handleInputChange={(name, value) => {
                                const date = new Date(formData1?.INTR1TIME);
                                date.setUTCHours(parseInt(value.slice(0, 2)));
                                date.setUTCMinutes(parseInt(value.slice(3)));
                                handleInputchange(name, date.toISOString());
                            }}

                        />
                    </div>
                    <div className="flex flex-col sm:flex-row   sm:items-end mt-2 ">
                        <Button variant="save" className="mb-2 h-7 sm:mb-0" onClick={schedule1} disabled={showSchedule1}>schedule</Button>
                        <div className="ms-auto ">
                            <Button variant={"print"} className="mb-2 mr-2 h-7 sm:mb-0" onClick={() => handleReset("reset1")} disabled={resetSchedule1}>Reset</Button>
                            <Button variant="update" className="h-7" onClick={saveData1} disabled={showSave1}>save</Button>
                        </div>
                    </div>
                    <Eselect
                        initialValue={formData1.INTR1STATUS?.toString()}
                        option={interviewStatus1}
                        title="Interview status:"
                        name={"INTR1STATUS"}
                        handleInputChange={handleInputchange}
                        disabled={true}
                    />
                    <div className="flex text-sm font-semibold"><p>Salary think of :</p><p className="ml-4">{formData1.INTR1SALARY?.toFixed(2)}</p></div>
                    <div className="break-words flex text-sm"><p className="font-semibold">Remark :</p><p className="ml-4"> {formData1.INTR1REMARK}</p></div>
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-6 w-full  px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp pb-1">
                    <div className="mb-2 sm:mb-0" >
                        <Eselect
                            h={"7"}
                            initialValue={formData1.INTR2BY}
                            option={empName}
                            title="Interviewer 2"
                            name="INTR2BY"
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2 sm:mb-0">
                        <Einput
                            title="date"
                            name={"INTR2DATE"}
                            type="date"
                            value={formData1.INTR2DATE}
                            handleInputChange={handleInputchange}

                        />
                    </div>
                    <div className="mb-2 sm:mb-0">
                        <Einput
                            title="time"
                            name="INTR2TIME"
                            type="time"
                            value={formatTimeToHHMM(formData1?.INTR2TIME)}
                            handleInputChange={(name, value) => {
                                const date = new Date(formData1?.INTR1TIME);
                                date.setUTCHours(parseInt(value.slice(0, 2)));
                                date.setUTCMinutes(parseInt(value.slice(3)));
                                handleInputchange(name, date.toISOString());
                            }}

                        />
                    </div>
                    <div className="flex flex-col sm:flex-row  sm:items-end mt-2 justify-between">
                        <Button variant={"save"} className="h-7" onClick={schedule2} disabled={showSchedule2}>schedule</Button>
                        <div className="ms-auto ">
                            <Button variant={"print"} className="mb-2 mr-2 h-7 sm:mb-0" onClick={() => handleReset("reset2")} disabled={resetSchedule2}>Reset</Button>
                            <Button variant="update" className="h-7" onClick={saveData2} disabled={showSave2}>save</Button>
                        </div>
                    </div>

                    <Eselect
                        initialValue={formData1.INTR2STATUS?.toString()}
                        option={interviewStatus2}
                        title={'Interview status:'}
                        name={"INTR2STATUS"}
                        handleInputChange={handleInputchange}
                        disabled={true}

                    />
                    <div className="flex text-sm font-semibold"><p>Salary think of :</p><p className="ml-4">{formData1.INTR2SALARY?.toFixed(2)}</p></div>
                    <div className="break-words flex text-sm"><p className="font-semibold">Remark :</p><p className="ml-4"> {formData1.INTR2REMARK}</p></div>

                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-6 w-full  px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp pb-1">

                    <div className="mb-2 sm:mb-0">
                        <Eselect
                            h={"7"}
                            initialValue={formData1.INTR3BY}
                            option={empName}
                            title="Interviewer 3"
                            name="INTR3BY"
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2 sm:mb-0" >
                        <Einput
                            title="date"
                            name={"INTR3DATE"}
                            type="date"
                            value={formData1.INTR3DATE}
                            handleInputChange={handleInputchange}

                        />
                    </div>
                    <div className="mb-2 sm:mb-0" >
                        <Einput
                            title="time"
                            name="INTR3TIME"
                            type="time"
                            value={formatTimeToHHMM(formData1?.INTR3TIME)}
                            handleInputChange={(name, value) => {
                                const date = new Date(formData1?.INTR1TIME);
                                date.setUTCHours(parseInt(value.slice(0, 2)));
                                date.setUTCMinutes(parseInt(value.slice(3)));
                                handleInputchange(name, date.toISOString());
                            }}
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row  sm:items-end mt-2 justify-between">
                        <Button variant={"save"} className="h-7" onClick={schedule3} disabled={showSchedule3}>schedule</Button>
                        <div className="ms-auto ">
                            <Button variant={"print"} className="mb-2 mr-2 h-7 sm:mb-0" onClick={() => handleReset("reset3")} disabled={resetSchedule3}>Reset</Button>
                            <Button variant="update" className="h-7" onClick={saveData3} disabled={showSave3}>save</Button>
                        </div>
                    </div>
                    <Eselect
                        initialValue={formData1.INTR3STATUS?.toString()}
                        option={interviewStatus3}
                        title={'Interview status:'}
                        name={"INTR3STATUS"}
                        handleInputChange={handleInputchange}
                        disabled={true}
                    />
                    <div className="flex text-sm font-semibold"><p>Salary think of :</p><p className="ml-4">{formData1.INTR3SALARY?.toFixed(2)}</p></div>
                    <div className="break-words flex text-sm"><p className="font-semibold">Remark :</p><p className="ml-4"> {formData1.INTR3REMARK}</p></div>
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-6 w-full  px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp pb-1">
                    <div className="mb-2 sm:mb-0">
                        <Eselect
                            h={"7"}
                            initialValue={formData1.INTR4BY}
                            option={empName}
                            title="Interviewer 4"
                            name="INTR4BY"
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div className="mb-2 sm:mb-0">
                        <Einput
                            title="date"
                            name={"INTR4DATE"}
                            type="date"
                            value={formData1.INTR4DATE}
                            handleInputChange={handleInputchange}
                        />
                    </div>
                    <div >
                        <Einput
                            title="time"
                            name="INTR4TIME"
                            type="time"
                            value={formatTimeToHHMM(formData1.INTR4TIME)}
                            handleInputChange={(name, value) => {
                                const date = new Date(formData1?.INTR1TIME);
                                date.setUTCHours(parseInt(value.slice(0, 2)));
                                date.setUTCMinutes(parseInt(value.slice(3)));
                                handleInputchange(name, date.toISOString());
                            }}
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row  sm:items-end mt-2 justify-between">
                        <Button variant={"save"} className="h-7" onClick={schedule4} disabled={showSchedule4}>schedule</Button>
                        <div className="ms-auto ">
                            <Button variant={"print"} className="mb-2 mr-2 h-7 sm:mb-0" onClick={() => handleReset("reset4")} disabled={resetSchedule4} >Reset</Button>
                            <Button variant="update" className="h-7" onClick={saveData4} disabled={showSave4}>save</Button>
                        </div>
                    </div>
                    <Eselect
                        initialValue={formData1.INTR4STATUS?.toString()}
                        option={interviewStatus4}
                        title={'Interview status:'}
                        name={'INTR4STATUS'}
                        handleInputChange={handleInputchange}
                        disabled={true}
                    />
                    <div className="flex text-sm font-semibold"><p>Salary think of :</p><p className="ml-4">{formData1.INTR4SALARY?.toFixed(2)}</p></div>
                    <div className="break-words flex text-sm"><p className="font-semibold">Remark :</p><p className="ml-4"> {formData1.INTR4REMARK}</p></div>
                </div>
            </div>
            <div className="grid grid-cols-12 w-full mt-1   px-1 dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp pb-1">
                <div className="lg:col-span-6 md:col-span-12 col-span-12">
                    <ATextArea
                        disabled={formData1?.INT_STATUS == '102' || formData1?.INT_STATUS == '103' || formData1.INT_STATUS == '104' || formData1?.INT_STATUS == '101' ? true : false}
                        rows={1} className="w-full -mt-1  dark:bg-primary dark:bg-opacity-10" title="reason" name="HR_REASON" value={formData1.HR_REASON} handleInputChange={handleInputchange} />
                </div>
                <div className="lg:col-span-3 col-span-12 md:col-span-6 flex">
                    <div className="lg:mt-5 ml-2">
                        <Button variant={"print"} className="h-9" onClick={rejectapi} disabled={formData1?.INT_STATUS == '101' || formData1?.INT_STATUS == '103' || formData1?.INT_STATUS == '104' || formData1?.INT_STATUS == '102' ? true : false}>reject</Button>
                    </div>

                    <div className="lg:mt-5 ml-2">
                        <Button variant={"save"} className="h-9" onClick={selectapi} disabled={formData1.INTR1STATUS == null ? true : formData1?.INT_STATUS == '102' || formData1?.INT_STATUS == '3' || formData1.INT_STATUS == '100' ? false : true}>select</Button>
                    </div>
                </div>
                <div className="lg:col-span-3 col-span-12 md:col-span-6 flex">
                    <div className="lg:mt-5 mt-2">

                        {formData1.INT_STATUS != '103' && <Button variant={"save"} className="h-9" onClick={modelopen} disabled={formData1.INT_STATUS == '101' ? false : true} >Create Employee Master</Button>}
                        {formData1.INT_STATUS == '103' && <Button variant={"print"} className="h-9" onClick={RemovefromEmployeeMaster}   >Remove from Employee Master</Button>}
                    </div>
                </div>
            </div>
            <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
                <DialogContent className="w-full max-w-screen-md h-[500px] overflow-y-scroll">
                    <DialogHeader>
                        <DialogTitle className="mt-2 ml-3 flex "><p>Candidate Details</p></DialogTitle>
                        <hr className="bg-body-color mx-2" />
                        <DialogDescription>
                            <div className="grid grid-cols-12 mb-10 gap-4">
                                <div className="col-span-12 md:col-span-6 lg:col-span-6">
                                    <Ainput
                                        disabled
                                        type="text"
                                        title="Employee Code"
                                        name="EMPCODE"
                                        value={formData1?.EMPCODE}
                                        handleInputChange={handleInputchange}
                                    />
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-6">
                                    <Ainput
                                        type="date"
                                        title="Date of Joining"
                                        name="CURRENTJOINDATE"
                                        value={formData1?.CURRENTJOINDATE}
                                        handleInputChange={handleInputchange}
                                    />
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-6">
                                    <Eselect
                                        h={"9"}
                                        title="Location"
                                        name="LOC_CODE"
                                        option={locationnoption}
                                        initialValue={formData1?.LOC_CODE?.toString()}
                                        handleInputChange={handleInputchange}
                                    />
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-6">
                                    <Eselect
                                        h={"9"}
                                        title="DESIGNATION"
                                        name="DESIGNATION"
                                        option={EMPLOYEEDESIGNATIONoption}
                                        initialValue={formData1?.DESIGNATION?.toString()}
                                        handleInputChange={handleInputchange}
                                    />
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-6">
                                    <Eselect
                                        h={"9"}
                                        option={divisionoption}
                                        title="Department"
                                        name="DIVISION"
                                        initialValue={formData1?.DIVISION}
                                        handleInputChange={handleInputchange}
                                    />
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-6">
                                    <Eselect
                                        h={"9"}
                                        option={SalRegionoption}
                                        title="REGION"
                                        name="Sal_Region"
                                        initialValue={formData1?.Sal_Region?.trim()}
                                        handleInputChange={handleInputchange}
                                    />
                                </div>
                                <div className="col-span-12 text-center md:col-span-12 lg:col-span-12">
                                    <Button variant={"save"} className="h-9" onClick={createempmaster}>create employee master</Button>
                                </div>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
            <HashloaderComponent isLoading={isLoading} />
            <div className="hidden print:block" ref={componentRef}>
                <Printout></Printout>
            </div>
            <div className="hidden print:block" ref={componentRef1}>
                <HindiPrintout></HindiPrintout>
            </div>
        </div>
    </>
}


