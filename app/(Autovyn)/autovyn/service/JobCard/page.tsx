"use client"
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import { MouseEventHandler, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useFormData } from "./Context/FormDataContext";
import Eselect from "@/components/atoms/Eselect";
import axios from "axios";
import VehicleCheckList from "./VehicleChecklist";
import General from "./general";
import { RotateCcw } from "lucide-react";
import { LuRefreshCcwDot } from "react-icons/lu";
import CustomerCoplain from "./CustomerComplain";
import ImageUpload from "./ImageUpload";
import JobEstimate from "./JobEstimate";
import LabourEntries from "./LabourEntries";
import { v4 as uuidv4 } from "uuid";
import AinputDate from "@/components/atoms/dateInput";
import { EButton } from "@/components/atoms/Ebutton";
import SpecialRemark from "./SpecialRemark";
import CustomerFeedback from "./CustomerFeedback";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import CustomDatePicker from "./DateInput";
import { useRouter, useSearchParams } from "next/navigation";
import PartRequisitionSlip from "./PartRequisitionSlip";
import { FaTools } from "react-icons/fa";

export default function JobCard() {
    const user = useCurrentUser();

    const searchParams = useSearchParams();
    const Tran_Id = searchParams.get("t3ht");
    const safeDecode = (value: string | null) => {
        try {
            if (!value) return null;
            return atob(value);
        } catch (e) {
            console.error("Invalid base64 in t3ht param:", value, e);
            return null;
        }
    };

    const Tran_Id1 = safeDecode(Tran_Id);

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

    const { formData, setFormData } = useFormData();
    const [isLoading, setIsLoading] = useState(false);
    const [BookTypes, setBookTypes] = useState([])
    const [ServiceType, setServiceType] = useState([])
    const [ServiceAsvisor, setServiceAsvisor] = useState([])
    const [TehsilOpstion, setTehsilOpstion] = useState([])
    const [District, setDistrict] = useState([]);
    const [state, setState] = useState([]);
    const [VehicleModeleOpstion, setVehicleModeleOpstion] = useState([])
    const [isClicked1, setIsClicked1] = useState(false);
    const [LabourData, setLabourData] = useState([])
    const [LabourDesc, setLabourDesc] = useState([])
    const [PartrData, setPartData] = useState([])
    const [MachanicName, setMachanicName] = useState([])
    const [InsuranceCompany, setInsuranceCompany] = useState([])
    // const [windowshow1, setWindowshow1] = useState(false);
    const [windowshow1, setWindowshow1] = useState(true);
    const [sign1, setSign1] = useState("-");
    const router = useRouter()


    const windowbutton1 = () => {
        setWindowshow1(!windowshow1);
        if (windowshow1 == false) {
            setSign1("-");
        } else {
            setSign1("+");
        }
    };




    const ModeofService = [
        { label: "WorkShop", value: "1" },
        { label: "OnSite Job", value: "2" },
        { label: "CNG Kit Service", value: "3" },
        { label: "Speed Governor", value: "4" },

    ];


    useEffect(() => {
        DropDownData()
    }, [])

    const DropDownData = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getDropdownOptions`,
                {
                    loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                    timeout: 15000,
                }
            );
            console.log(result, "getDropdownOptions");
            setFormData((prev) => ({
                ...prev,
                Stat_Code: result?.data?.defaultState
            }))
            console.log(result?.data?.defaultState, "abcd")
            const firstBookType = result.data.data?.BookTypes?.[0];
            if (firstBookType) {
                setFormData((prev) => ({
                    ...prev,
                    RegisterNo: String(firstBookType.value), // default select first option
                }));
            }

            setBookTypes(
                (result.data.data?.BookTypes || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setServiceType(
                (result.data.data?.SERVICETYPE || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setServiceAsvisor(
                (result.data.data?.advisor || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setTehsilOpstion(
                (result.data.data?.Tehsil || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setDistrict(
                (result.data.data?.District || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setState(
                (result.data.data?.STATE || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setVehicleModeleOpstion(
                (result.data.data?.ModelVariants || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setLabourData(
                (result.data.data?.labour || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );


            setLabourDesc(
                (result.data.data?.labour1 || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value),
                }))
            );

            setMachanicName(
                (result.data.data?.mechanic || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );


            setInsuranceCompany(
                (result.data.data?.insurance || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setPartData(
                (result.data.data?.Part || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );



        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const saveData = async () => {

        if (!formData?.RegisterNo) {
            showSideAlert("Please enter a Book Name", "warning");
            return;
        }

        if (!formData?.Job_No) {
            showSideAlert("Please enter a Job_No", "warning");
            return;
        }

        if (!formData?.ModeOfService) {
            showSideAlert("Please enter a ModeOfService", "warning");
            return;
        }

        if (formData.Pin_Code && !/^\d{6}$/.test(formData.Pin_Code)) {
            showSideAlert("Please enter a valid 6-digit PIN Code.", "warning");
            return;
        }

        if (formData.Mobile_No && !/^\d{10}$/.test(formData.Mobile_No)) {
            showSideAlert("Please enter a valid 10-digit Mobile No.", "warning");
            return;
        }

        if (formData.Phone_No && !/^\d{10}$/.test(formData.Phone_No)) {
            showSideAlert("Please enter a valid 10-digit Phone No.", "warning");
            return;
        }

        if (formData.Driver_No && !/^\d{10}$/.test(String(formData.Driver_No))) {
            showSideAlert("Please enter a valid 10-digit Driver_No", "warning");
            return;
        }
        if (!formData?.Kms) {
            showSideAlert("Please enter Kms", "warning");
            return;
        }
        if (!formData?.Average_km) {
            showSideAlert("Please enter Average_km", "warning");
            return;
        }

        if (!formData?.Sadvisor) {
            showSideAlert("Please select Service Advisor", "warning");
            return;
        }

        if (!formData?.CustomberName) {
            showSideAlert("Please enter Customer Name", "warning");
            return;
        }
        if (!formData?.Mobile_No) {
            showSideAlert("Please enter Mobile No", "warning");
            return;
        }
        if (!formData?.ServiceType) {
            showSideAlert("Please select Service Type", "warning");
            return;
        }

        console.log(formData, "formdata")

       

        const formDataToSend = new FormData();
        if (Object.keys(formData).length > 0) {
            formDataToSend.append("formData", JSON.stringify({
                ...formData,
                EMPCODE: user?.EMPCODE,
                Loc_Code: user?.branch,
            }));
        }


        if (formData.Document1 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document1`,
                formData.Document1,
                `${fileName}.${formData.Document1.type?.split("/")[1]}`
            );
        }
        if (formData.Document2 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document2`,
                formData.Document2,
                `${fileName}.${formData.Document2.type?.split("/")[1]}`
            );
        }
        if (formData.Document3 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document3`,
                formData.Document3,
                `${fileName}.${formData.Document3.type?.split("/")[1]}`
            );
        }
        if (formData.Document4 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document4`,
                formData.Document4,
                `${fileName}.${formData.Document4.type?.split("/")[1]}`
            );
        }

        if (formData.Document5 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document5`,
                formData.Document5,
                `${fileName}.${formData.Document5.type?.split("/")[1]}`
            );
        }

        if (formData.Document6 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document6`,
                formData.Document6,
                `${fileName}.${formData.Document6.type?.split("/")[1]}`
            );
        }

        if (formData.Document7 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document7`,
                formData.Document7,
                `${fileName}.${formData.Document7.type?.split("/")[1]}`
            );
        }

        if (formData.Document8 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document8`,
                formData.Document8,
                `${fileName}.${formData.Document8.type?.split("/")[1]}`
            );
        }


        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/SaveInvoiceEntry`,
                formDataToSend,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        compcode: user?.Comp_Code,
                        name: user?.name,

                    },
                    timeout: 15000,
                }
            );

            console.log("Server response:", result);
            showSideAlert("Data saved successfully.", "success");
            
            window.location.reload();
        } catch (error) {
            setIsLoading(false);
            console.error("Error saving data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while saving Job Card Data";
            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };



    const UpdateData = async () => {

        if (!formData?.RegisterNo) {
            showSideAlert("Please enter a Book Name", "warning");
            return;
        }

        if (!formData?.Job_No) {
            showSideAlert("Please enter a Job_No", "warning");
            return;
        }

        if (!formData?.ModeOfService) {
            showSideAlert("Please enter a ModeOfService", "warning");
            return;
        }

        if (formData.Pin_Code && !/^\d{6}$/.test(formData.Pin_Code)) {
            showSideAlert("Please enter a valid 6-digit PIN Code.", "warning");
            return;
        }

        if (formData.Mobile_No && !/^\d{10}$/.test(formData.Mobile_No)) {
            showSideAlert("Please enter a valid 10-digit Mobile No.", "warning");
            return;
        }

        if (formData.Phone_No && !/^\d{10}$/.test(formData.Phone_No)) {
            showSideAlert("Please enter a valid 10-digit Phone No.", "warning");
            return;
        }

        if (formData.Driver_No && !/^\d{10}$/.test(String(formData.Driver_No))) {
            showSideAlert("Please enter a valid 10-digit Driver_No", "warning");
            return;
        }

        if (!formData?.Kms) {
            showSideAlert("Please enter Kms", "warning");
            return;
        }
        if (!formData?.Average_km) {
            showSideAlert("Please enter Average_km", "warning");
            return;
        }

        if (!formData?.Sadvisor) {
            showSideAlert("Please select Service Advisor", "warning");
            return;
        }

        if (!formData?.CustomberName) {
            showSideAlert("Please enter Customer Name", "warning");
            return;
        }
        if (!formData?.Mobile_No) {
            showSideAlert("Please enter Mobile No", "warning");
            return;
        }
        if (!formData?.ServiceType) {
            showSideAlert("Please select Service Type", "warning");
            return;
        }

        console.log(formData, "formdata Update")

        const formDataToSend = new FormData();
        if (Object.keys(formData).length > 0) {
            formDataToSend.append("formData", JSON.stringify({
                ...formData,
                EMPCODE: user?.EMPCODE,
                Loc_Code: user?.branch,
                TRAN_ID: Tran_Id1,
            }));
        }


        if (formData.Document1 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document1`,
                formData.Document1,
                `${fileName}.${formData.Document1.type?.split("/")[1]}`
            );
        }
        if (formData.Document2 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document2`,
                formData.Document2,
                `${fileName}.${formData.Document2.type?.split("/")[1]}`
            );
        }
        if (formData.Document3 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document3`,
                formData.Document3,
                `${fileName}.${formData.Document3.type?.split("/")[1]}`
            );
        }
        if (formData.Document4 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document4`,
                formData.Document4,
                `${fileName}.${formData.Document4.type?.split("/")[1]}`
            );
        }

        if (formData.Document5 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document5`,
                formData.Document5,
                `${fileName}.${formData.Document5.type?.split("/")[1]}`
            );
        }

        if (formData.Document6 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document6`,
                formData.Document6,
                `${fileName}.${formData.Document6.type?.split("/")[1]}`
            );
        }

        if (formData.Document7 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document7`,
                formData.Document7,
                `${fileName}.${formData.Document7.type?.split("/")[1]}`
            );
        }

        if (formData.Document8 instanceof Blob) {
            const fileName = uuidv4();
            formDataToSend.append(
                `Document8`,
                formData.Document8,
                `${fileName}.${formData.Document8.type?.split("/")[1]}`
            );
        }

        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/UpdateInvoiceEntry`,
                formDataToSend,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                    timeout: 15000,
                }
            );

            // console.log("Server response:", result);
            showSideAlert("Data updated successfully.", "success");
            setFormData({});
            router.push(`/autovyn/service/JobCard/JobCardView`);
            setIsLoading(false);

        } catch (error) {
            setIsLoading(false);
            console.error("Error saving data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while saving Job Card Data";
            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };

    const FetchChassisDetails = async () => {
        if (!formData?.ChSrlNo && !formData?.Regn_No) {
            showSideAlert("Please enter the Chassis Number or Registration Number", "error");
            return;
        }
        try {
            setIsClicked1(true);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/FetchChassisDetails`,
                {
                    ...formData,
                    chassisNo: formData?.ChSrlNo,
                    Loc_Code: user?.branch,
                    regNo: formData?.Regn_No,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "FetchChassisDetails")
            const responseData = result?.data?.data?.[0];
            setFormData((prev) => ({
                ...prev,
                ...responseData
            }));



            setIsClicked1(false);

        } catch (error) {
            setIsClicked1(false);
            setIsLoading(false);
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching chassis details.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsClicked1(false);
            setIsLoading(false);
        }
    };



    useEffect(() => {
        GetNextJobNo()
    }, [])
    const GetNextJobNo = async () => {

        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetNextJobNo`,
                {
                    Loc_Code: user?.branch,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                    timeout: 15000,
                }
            );

            console.log(result, "GetNextJobNo")
            const responseData = result?.data;
            setFormData((prev) => ({
                ...prev,
                ...responseData,
                Job_No: responseData?.jobNo
            }));
            setIsLoading(false);
        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching chassis details.";
            showSideAlert(errMessage, "error");
        } finally {

            setIsLoading(false);
        }
    };


    useEffect(() => {
        if (Tran_Id1) {
            GetInvoiceByTranId();
        }
    }, [Tran_Id1]);

    const [tranid, setTranId] = useState("");

    const GetInvoiceByTranId = async () => {
        setFormData({});
        try {
            setIsLoading(true);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetInvoiceByTranId`,
                {
                    Loc_Code: user?.branch,
                    Tran_Id: Tran_Id1,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result?.data?.data, "GetInvoiceByTranId")
            const responseData = result?.data?.data?.formData || {};
            setTranId(responseData?.TRAN_ID || "")
            const labourEntries = result?.data?.data?.labourEntries || [];
            // const PartRequisitionSlip = result?.data?.data?.PartRequisitionSlip || [];
            const docUploads = result?.data?.data?.docUploads || [];

            const docUploadMap = {};
            docUploads.forEach((item, index) => {
                if (index < 8) {
                    docUploadMap[`Document${index + 1}`] = item.path;
                    docUploadMap[`Document${index + 1}_Desc`] = item.description || "";
                }
            });
            const formatTime = (timeString: any) => {
                if (!timeString) return null;
                const paddedTime = String(timeString).padStart(4, '0');
                return `${paddedTime.slice(0, 2)}:${paddedTime.slice(2)}`;
            };

            setFormData((prev) => ({
                ...prev,
                ...responseData,
                ...docUploadMap, // ✅ include mapped images/descriptions here
                PromiseTime: formatTime(responseData?.PromiseTime),
                JobOpTime: formatTime(responseData?.JobOpTime),
                CloseTime: formatTime(responseData?.CloseTime),
                LabourEntries: labourEntries,
                PartRequisitionSlip: PartRequisitionSlip,
                DocUploads: docUploads,
            }));
        } catch (error) {
            console.error("Error fetching invoice data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching invoice data.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };


    const handleInputChange = (name: string, value: string) => {
        if (name === "insuDate") {
            if (value) {
                const insuranceDate = new Date(value);
                if (!isNaN(insuranceDate.getTime())) {
                    const validUptoDate = new Date(insuranceDate);
                    validUptoDate.setFullYear(validUptoDate.getFullYear() + 1);
                    validUptoDate.setDate(validUptoDate.getDate() - 1);
                    const formattedDate = validUptoDate.toISOString().split('T')[0];

                    setFormData((prevData) => ({
                        ...prevData,
                        [name]: value,
                        ValidUpto: formattedDate
                    }));
                    return;
                }
            } else {
                // Clear ValidUpto when insuDate is empty
                setFormData((prevData) => ({
                    ...prevData,
                    [name]: value,
                    ValidUpto: ""
                }));
                return;
            }
        }

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };



    useEffect(() => {
        if (formData.insuDate) {
            const insuranceDate = new Date(formData.insuDate);
            if (!isNaN(insuranceDate.getTime())) {
                const validUptoDate = new Date(insuranceDate);
                validUptoDate.setFullYear(validUptoDate.getFullYear() + 1);
                validUptoDate.setDate(validUptoDate.getDate() - 1);

                const formattedDate = validUptoDate.toISOString().split("T")[0];

                setFormData((prevData) => ({
                    ...prevData,
                    ValidUpto: formattedDate,
                }));
            }
        } else {
            // Clear ValidUpto when insuDate is empty
            setFormData((prevData) => ({
                ...prevData,
                ValidUpto: "",
            }));
        }
    }, [formData.insuDate]);


    function getCurrentDate(monthsBack = 0) {
        const today = new Date();
        today.setMonth(today.getMonth() - monthsBack);
        const year = today.getFullYear();
        let month: string | number = today.getMonth() + 1;
        let day: string | number = today.getDate();

        if (month < 10) month = "0" + month;
        if (day < 10) day = "0" + day;

        return `${year}-${month}-${day}`; // ✅ format: YYYY-MM-DD
    }

    useEffect(() => {
        const currentDate = getCurrentDate();
        setFormData((prev) => ({
            ...prev,
            Date: prev?.Date || currentDate,
        }));
    }, []);

    const handlePriceBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        let formattedValue = parseFloat(value).toFixed(2);
        handleInputChange(name, formattedValue);
    };


    useEffect(() => {
        if (activeTab === 8) {
            router.push("/autovyn/service/JobCard/JobEstimate");

            setFormData((prev) => ({
                ...prev,
                flagJob: true,
                EstimateTran: tranid,
                JobNumber: formData?.Job_No,

            }));


        } else if (activeTab === 9) {
            router.push("/autovyn/service/JobCard/Performa_Invoice");

            setFormData((prev) => ({
                ...prev,
                flagPerforma: true,
                JobNumber: formData?.Job_No,
                EstimateTran: tranid,
            }))

        } else if (activeTab === 10) {
            router.push("/autovyn/service/JobCard/CashMemoInvoice");

            setFormData((prev) => ({
                ...prev,
                flagCashMemo: true,
                EstimateTran: tranid,
                JobNumber: formData?.Job_No,
            }))
        } else if (activeTab === 11) {
            router.push("/autovyn/service/JobCard/DebitMemoInvoice");

            setFormData((prev) => ({
                ...prev,
                flagDebitMemo: true,
                EstimateTran: tranid,
                JobNumber: formData?.Job_No,
            }))
        } else if (activeTab === 12) {
            router.push("/autovyn/service/JobCard/RequisitionSlip");
            setFormData((prev) => ({
                ...prev,
                JobNumber: formData?.Job_No,
                EstimateNo: formData?.Job_Estimate_No,
                JobChassisNo: formData?.ChSrlNo,
                jobRegNo: formData?.Regn_No,
                JobVehicleModel: formData?.VehicleModele,
                CustomberName: formData?.CustomberName,
                MOBILENO: formData?.Mobile_No,
                Performa_Supp_Address: formData?.CustomberAdders,
                JobEngineNo: formData?.Engine_No,
                flagRequisition: true,
            }))
        }
        if (activeTab === 2) {
            setWindowshow1(false)
        }
        if (activeTab === 1) {
            setWindowshow1(true)
        } if (activeTab === 5) {
            setWindowshow1(false)
        }
    }, [activeTab, router]);




    return (
        <div>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                    <h1 className="flex gap-x-2 font-medium text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                        <FaTools size={30} className="" title="Service" />
                        Job Card
                    </h1>
                    <div className="flex  flex-wrap gap-x-2">
                        {!Tran_Id1 && <Button className="ml-1" variant={"save"} onClick={saveData}>Save</Button>}
                        {Tran_Id1 && <Button className="ml-1" variant={"update"} onClick={UpdateData}>Update</Button>}
                        <Button className="ml-1" variant={"print"} onClick={() => window.history.back()}>Back</Button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2  px-2 py-2">
                <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-3 ">
                    <Eselect
                        h={6}
                        className="h-6"
                        title="Register"
                        option={BookTypes || []}
                        name="RegisterNo"
                        initialValue={formData?.RegisterNo}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-3">
                    <Ainput
                        className="h-6"
                        title="Job No"
                        type="number"
                        name="Job_No"
                        value={formData?.Job_No}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                        disabled
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-3">
                    <Ainput
                        className="h-[25px]"
                        type="date"
                        title="Date"
                        name="Date"
                        value={formData?.Date}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                        disabled
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-3">
                    <Eselect
                        h={6}
                        className="h-6"
                        title="Mode of Service"
                        option={ModeofService || []}
                        name="ModeOfService"
                        initialValue={formData?.ModeOfService}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                    />
                </div>

                {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Job Estimate No"
                        type="number"
                        name="Job_Estimate_No"
                        value={formData?.Job_Estimate_No}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    // disabled
                    />
                </div> */}


                <div className="col-span-12 mt-1">

                    <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
                        <EButton
                            variant={"save"}
                            onClick={windowbutton1}
                            className="mr-2"
                        >
                            {sign1}
                        </EButton>{" "}
                        {""}
                        Vehicle Information  And  Customer Information
                    </p>


                    {windowshow1 && (
                        <>
                            <div className="grid grid-cols-12 gap-x-2">
                                <div className="col-span-12 md:col-span-6">
                                    <div className="relative border border-dark dark:border-white rounded mt-2  py-2">
                                        <div className="absolute -mt-4 left-4  bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                                            Vehicle Information
                                        </div>
                                        <div className="grid grid-cols-12 p-1 gap-1 pt-4 px-2 py-2">
                                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-6">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Chassis No"}
                                                    type={"text"}
                                                    name={"ChSrlNo"}
                                                    value={formData?.ChSrlNo}
                                                    handleInputChange={handleInputChange}

                                                />
                                            </div>



                                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-5">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Registration No."}
                                                    type={"text"}
                                                    name={"Regn_No"}
                                                    value={formData?.Regn_No}
                                                    handleInputChange={handleInputChange} />
                                            </div>

                                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-1 ">
                                                <div className="bg-primary text-center font-bold text-white h-6 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                                                    <LuRefreshCcwDot
                                                        className={`h-4 w-full mt-1 ${isClicked1 ? "animate-spin" : ""}`}
                                                        onClick={FetchChassisDetails} />
                                                </div>
                                            </div>
                                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Engine No."}
                                                    type={"text"}
                                                    name={"Engine_No"}
                                                    value={formData?.Engine_No}
                                                    handleInputChange={handleInputChange} />
                                            </div>

                                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                                                <Eselect
                                                    className="h-6"
                                                    title={"Vehicle Model"}
                                                    option={VehicleModeleOpstion || []}
                                                    name={"VehicleModele"}
                                                    initialValue={formData?.VehicleModele}
                                                    handleInputChange={handleInputChange} />
                                            </div>

                                            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                                                <Eselect
                                                    className="h-6"
                                                    title={"Service Type "}
                                                    option={ServiceType || []}
                                                    name={"ServiceType"}
                                                    initialValue={formData?.ServiceType}
                                                    handleInputChange={handleInputChange}
                                                    redlabel="*"
                                                />
                                            </div>

                                            <div className="col-span-12 md:col-span-6">
                                                <Eselect
                                                    className="h-6"
                                                    title={"Service Advisor"}
                                                    option={ServiceAsvisor || []}
                                                    name={"Sadvisor"}
                                                    initialValue={formData?.Sadvisor}
                                                    handleInputChange={handleInputChange}
                                                    redlabel="*"
                                                />
                                            </div>

                                            <div className="col-span-12 md:col-span-6">
                                                <div className="grid grid-cols-12 gap-x-2">
                                                    <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6">
                                                        <Ainput
                                                            className="h-6"
                                                            title={"Coupon No"}
                                                            type="number"
                                                            name={"Coupon_No"}
                                                            value={formData?.Coupon_No}
                                                            handleInputChange={handleInputChange} />
                                                    </div>
                                                    <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6">
                                                        <Ainput
                                                            className="h-6 text-right"
                                                            title={"Coupon Amount"}
                                                            type="number"
                                                            name={"Coupon_Amt"}
                                                            value={formData?.Coupon_Amt}
                                                            handleInputChange={handleInputChange}
                                                            onBlur={handlePriceBlur}
                                                        />

                                                    </div>
                                                </div>

                                            </div>

                                            <div className="col-span-12 md:col-span-6">
                                                <div className="grid grid-cols-12 gap-x-2">
                                                    <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6">
                                                        <Ainput
                                                            className="h-6"
                                                            title={"Lab. Estimate"}
                                                            type="number"
                                                            name={"Lab_Estirnate"}
                                                            value={formData?.Lab_Estirnate}
                                                            handleInputChange={handleInputChange} />
                                                    </div>
                                                    <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6">
                                                        <Ainput
                                                            className="h-6"
                                                            title={"Part Est."}
                                                            type="number"
                                                            name={"PartEst"}
                                                            value={formData?.PartEst}
                                                            handleInputChange={handleInputChange} />
                                                    </div>
                                                </div>

                                            </div>

                                        </div>
                                    </div>

                                </div>
                                <div className="col-span-12 md:col-span-6">
                                    <div className="relative border border-dark dark:border-white rounded mt-2  py-2">
                                        <div className="absolute -mt-4 left-4  bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                                            Customer Information
                                        </div>
                                        <div className="grid grid-cols-12 p-1 gap-1 pt-4 px-2 ">
                                            <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-4">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Customer Name"}
                                                    type={"text"}
                                                    name={"CustomberName"}
                                                    value={formData?.CustomberName}
                                                    handleInputChange={handleInputChange}
                                                    redlabel="*"
                                                />
                                            </div>
                                            <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-8">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Customer Address"}
                                                    type={"text"}
                                                    name={"CustomberAdders"}
                                                    value={formData?.CustomberAdders}
                                                    handleInputChange={handleInputChange} />
                                            </div>
                                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Customer Id No."}
                                                    type={"text"}
                                                    name={"CustId"}
                                                    value={formData?.CustId}
                                                    handleInputChange={handleInputChange} />
                                            </div>

                                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                                <Eselect
                                                    h={6}
                                                    className="h-6"
                                                    title={"Tehsil"}
                                                    option={TehsilOpstion || []}
                                                    name={"Tehsil"}
                                                    initialValue={formData?.Tehsil}
                                                    handleInputChange={handleInputChange} />
                                            </div>

                                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                                <Eselect
                                                    h={6}
                                                    className="h-6"
                                                    title={"City"}
                                                    option={District || []}
                                                    name={"Dist_Code"}
                                                    initialValue={formData?.Dist_Code}
                                                    handleInputChange={handleInputChange} />
                                            </div>

                                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                                <Eselect
                                                    h={6}
                                                    className="h-6"
                                                    title={"State"}
                                                    option={state}
                                                    name={"Stat_Code"}
                                                    initialValue={formData?.Stat_Code}
                                                    handleInputChange={handleInputChange} />
                                            </div>


                                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Pin Code"}
                                                    type={"text"}
                                                    name={"Pin_Code"}
                                                    value={formData?.Pin_Code}
                                                    handleInputChange={handleInputChange}
                                                    onInput={(e) => { const value = e.target.value.replace(/\D/g, ""); e.target.value = value.slice(0, 6); }} />
                                            </div>

                                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Mobile No"}
                                                    type={"number"}
                                                    handleInputChange={handleInputChange}
                                                    name={"Mobile_No"}
                                                    value={formData?.Mobile_No}
                                                    onInput={(e) => {
                                                        const value = e.target.value.replace(/\D/g, "");
                                                        e.target.value = value.slice(0, 10);
                                                    }}
                                                    redlabel="*"
                                                />
                                            </div>



                                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Phone No"}
                                                    type={"number"}
                                                    handleInputChange={handleInputChange}
                                                    name={"Phone_No"}
                                                    value={formData?.Phone_No}
                                                    onInput={(e) => {
                                                        const value = e.target.value.replace(/\D/g, "");
                                                        e.target.value = value.slice(0, 10);
                                                    }} />
                                            </div>

                                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Driver No"}
                                                    type={"number"}
                                                    name={"Driver_No"}
                                                    value={formData?.Driver_No}
                                                    handleInputChange={handleInputChange}
                                                    onInput={(e) => {
                                                        const value = e.target.value.replace(/\D/g, "");
                                                        e.target.value = value.slice(0, 10);
                                                    }}
                                                />
                                            </div>

                                            <div className="col-span-12 sm:col-span-12 md:col-span-4 lg:col-span-4">
                                                <Ainput
                                                    className="h-6"
                                                    title={"Sold By Dealer"}
                                                    type={"text"}
                                                    name={"SoldByDlr"}
                                                    value={formData?.SoldByDlr}
                                                    handleInputChange={handleInputChange} />
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                </div>



                <div className="col-span-12">
                    <div className="grid grid-cols-12 gap-x-2">
                        <div className="col-span-12 sm:col-span-3 md:col-span-3 lg:col-span-1">
                            <Ainput
                                className="h-6"
                                title={"Kms"}
                                type="number"
                                name={"Kms"}
                                value={formData?.Kms}
                                handleInputChange={handleInputChange}
                                redlabel="*"
                            />
                        </div>
                        <div className="col-span-12 sm:col-span-3 md:col-span-3 lg:col-span-1">
                            <Ainput
                                className="h-6"
                                title={"Hours"}
                                type="number"
                                name={"Hours"}
                                value={formData?.Hours}
                                handleInputChange={handleInputChange}
                            />
                        </div>
                        <div className="col-span-12 sm:col-span-3 md:col-span-3 lg:col-span-1">
                            <Ainput
                                className="h-6"
                                title={"Avg km/Day"}
                                type="number"
                                name={"Average_km"}
                                value={formData?.Average_km}
                                handleInputChange={handleInputChange}
                                redlabel="*"
                            />
                        </div>

                        {/* <div className="col-span-12 sm:col-span-3 md:col-span-3 lg:col-span-1">
                            <Ainput
                                className="h-6"
                                title={"ECU No."}
                                type="number"
                                name={"ECU_No"}
                                value={formData?.ECU_No}
                                handleInputChange={handleInputChange}
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-3 md:col-span-3 lg:col-span-2">
                            <Ainput
                                className="h-6"
                                title={"Make"}
                                type="text"
                                name={"Make"}
                                value={formData?.Make}
                                handleInputChange={handleInputChange}
                            />
                        </div> */}

                        <div className="col-span-12 sm:col-span-3 md:col-span-3 lg:col-span-3">
                            <Eselect
                                className="h-6"
                                title={"Insurance Company "}
                                option={InsuranceCompany || []}
                                name={"InsuCo"}
                                initialValue={formData?.InsuCo}
                                handleInputChange={handleInputChange}
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-3 md:col-span-3 lg:col-span-2">
                            <Ainput
                                className="h-[25px]"
                                title={"Insurance Date"}
                                type="date"
                                name={"insuDate"}
                                value={formData?.insuDate}
                                handleInputChange={handleInputChange}
                                redlabel=""
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-3  md:col-span-3 lg:col-span-2">
                            <Ainput
                                className="h-[25px]"
                                title={"Valid Upto"}
                                type="date"
                                name={"ValidUpto"}
                                value={formData?.ValidUpto}
                                handleInputChange={handleInputChange}
                                disabled
                            />
                        </div>

                        <div className="col-span-12 md:col-span-6 lg:col-span-2">
                            <CustomDatePicker
                                className="h-[25px]"
                                title={"Sale Date"}
                                type="date"
                                name={"saleDate"}
                                value={formData?.saleDate}
                                handleInputChange={handleInputChange}
                            />
                        </div>
                    </div>
                </div>


            </div>



            <div className="grid grid-cols-12 w-full mt-2">
                <div className="col-span-12 w-full h-auto overflow-x-scroll  xl:overflow-x-hidden gap-x-3 flex whitespace-nowrap  justify-between bg-white dark:bg-primary dark:bg-opacity-10 shadow rounded ">


                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 8
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="8"
                        onClick={handleTabClick}
                    >
                        Job Estimate
                    </button>

                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 12
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="12"
                        onClick={handleTabClick}
                    >
                        RequisitionSlip
                    </button>

                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 9
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="9"
                        onClick={handleTabClick}
                    >
                        Performa Invoice
                    </button>

                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 10
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="10"
                        onClick={handleTabClick}
                    >
                        Cash Memo Invoice
                    </button>

                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 11
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="11"
                        onClick={handleTabClick}
                    >
                        Debit Memo Invoice
                    </button>
                </div>
            </div>




            <div className="grid grid-cols-12 w-full mt-2">
                <div className="col-span-12 w-full h-auto overflow-x-scroll  xl:overflow-x-hidden gap-x-3 flex whitespace-nowrap  justify-between bg-white dark:bg-primary dark:bg-opacity-10 shadow rounded ">

                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 1
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="1"
                        onClick={handleTabClick}
                    >
                        General
                    </button>



                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 2
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="2"
                        onClick={handleTabClick}
                    >
                        Veh.Checklist
                    </button>

                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 3
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="3"
                        onClick={handleTabClick}
                    >
                        Customer Complain
                    </button>


                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 4
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="4"
                        onClick={handleTabClick}
                    >
                        Image Upload
                    </button>



                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 5
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="5"
                        onClick={handleTabClick}
                    >
                        Labour Entries
                    </button>

                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 6
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="6"
                        onClick={handleTabClick}
                    >
                        Special Remark
                    </button>

                    <button
                        className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 7
                            ? "bg-primary text-white"
                            : "text-black dark:text-white"
                            }`}
                        data-tab-number="7"
                        onClick={handleTabClick}
                    >
                        Customer Feedback
                    </button>
                </div>
            </div>

            <div>
                {activeTab === 1 && (<General />)}
                {activeTab === 2 && (<VehicleCheckList />)}
                {activeTab === 3 && (<CustomerCoplain />)}
                {activeTab === 4 && (<ImageUpload />)}
                {activeTab === 5 && (<LabourEntries LabourData={LabourData} MachanicName={MachanicName} LabourDesc={LabourDesc} />)}
                {activeTab === 6 && (<SpecialRemark />)}
                {activeTab === 7 && (<CustomerFeedback />)}
                {/* {activeTab === 12 && (<PartRequisitionSlip PartrData={PartrData} />)} */}
            </div>

            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}