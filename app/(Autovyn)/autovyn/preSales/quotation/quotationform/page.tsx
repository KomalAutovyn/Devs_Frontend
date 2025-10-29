
"use client"
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import ImageA from "@/components/atoms/Image";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import Quotationpdf from "../quotationpdf";
import Eselect from "@/components/atoms/Eselect";


export default function Page() {

    const [dateTime, setDateTime] = useState('');
    useEffect(() => {
        const updateDateTime = () => {
            const now = new Date();
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            const formattedDate = now.toLocaleDateString('en-US', options);
            const formattedTime = now.toLocaleTimeString('en-US', { hour12: false });
            const formattedDateTime = `${formattedDate} ${formattedTime}`;
            setDateTime(formattedDateTime);
        };

        updateDateTime();
        const intervalId = setInterval(updateDateTime, 1000);
        return () => clearInterval(intervalId);
    }, []);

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



    const { formData, setFormData } = useFormData();
    const quantity = Array.from({ length: 9 }, (_, i) => ({
        value: (i + 1).toString(),
        label: (i + 1).toString(),
    }));

    const componentRef = useRef();
    const componentRef1 = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });

    const [errors, setErrors] = useState({});
    const [DseOption, setDseOption] = useState([])
    const [TlOption, setTlOption] = useState([])
    const [Model, setModelgroup] = useState([])
    const [variant, setVariant] = useState([])
    const [Color, setColor] = useState([])
    const [company, setCompany] = useState([]);
    const [companylogo, setcompanylogo] = useState();
    const [isLoading, setIsLoading] = useState(false);


    const user = useCurrentUser();
    useEffect(() => {
        printapi()
    }, [])
    const printapi = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Dealsheet/PreData`,
                {
                    multi_loc: user?.branch, branch: user?.branch
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(response, "/Dealsheet/PreData")
            setCompany(response.data.BranchData);
            setcompanylogo(response.data.BranchDatalogo);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };





    useEffect(() => {
        if (formData.model) {
            Modelvariant()
        }
    }, [formData.model])

    const Modelvariant = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/varient`,
                {
                    ModelGroup: formData.model,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setVariant(result.data.Result);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const saveapi = async () => {
        setFormData((prevData) => ({
            ...prevData,
            save: true,

        }));

    };


    const handelUpDate = () => {
        setFormData((prevData) => ({
            ...prevData,
            update: true,
        }));
    }



    useEffect(() => {
        console.log(formData.update, formData.save);

        if (formData.update == true || formData.save == true) {
            console.log("true");
            setIsLoading(true);
        } else {
            console.log("false");
            setIsLoading(false);

        }
    }, [formData.update, formData.save]);





    useEffect(() => {
        if (formData.flag1 == false || formData.flag == false) {
            GetMaxquotation()
        }

    }, [])


    const GetMaxquotation = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/findMaxquotation`,
                {
                    loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(response, "findMaxquotation")
            setFormData((prevData) => ({
                ...prevData,
                tran_id: response.data.tran_id,
                Enq_id: response.data.Enq_id,
                loc_code: user?.branch,
                create_by: user?.name,
            }));
        } catch (error) {
            console.error("Error fetching the max quotation:", error);
        }
        finally {
            setIsLoading(false);
        }
    };




    useEffect(() => {
        if (formData?.enquiry_no) {
            return
        } else {
            maxenquiryno()
        }
    }, [])

    const maxenquiryno = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/maxenquiryno`,
                {
                    loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(response, "maxenquiryno")
            setFormData((prevData) => ({
                ...prevData,
                enquiry_no: response.data.Result.tran_id,

            }));
        } catch (error) {
            console.error("Error fetching the max quotation:", error);
        }
        finally {
            setIsLoading(false);
        }
    };


    const showapi = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getInsertedData1`,
                {
                    tran_id: formData.tran_id,
                    Loc_code : user?.branch
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            const quationData = result.data?.Result[0]
            if (quationData) {
                setFormData((prevData) => ({
                    ...prevData,
                    ...quationData,
                    flag1: true,
                    mailwhatsup: true,

                }));
            }
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        showapi()
    }, [])








    useEffect(() => {
        dseTl()
    }, [])

    const dseTl = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/findMasters`,
                {},
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            console.log(result, "findMasters");
            setDseOption(result.data.Result.DESG)
            setTlOption(result.data.Result.TL)
            setColor(result.data.Result.color);
            setModelgroup(result.data.Result.modelGrp);
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };
    const ShareWhatApp = async () => {

        if (!formData?.whatsApp_no || formData.whatsApp_no.length !== 10) {
            showSideAlert("Please enter a valid 10-digit WhatsApp number", "warning");
            return;
        }


        console.log(formData?.tran_id, "sendwhatsapp by Tran_id")
        console.log(formData?.Enq_id, "sendwhatsapp by Enq_id")

        try {
            setIsLoading(true)
            let Enq_id1

            if (formData?.Enq_id) {
                Enq_id1 = formData?.Enq_id;
                console.log(Enq_id1, "1")
            }
            else if (formData?.Enq_id == null) {
                Enq_id1 = formData?.tran_id
                console.log(Enq_id1, "2")
            }
            else {
                Enq_id1 = formData?.tran_id
                console.log(Enq_id1, "3")
            }
            console.log(Enq_id1, "Enq_id1")
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/sendwhatsapp`,
                {
                    tran_id: formData.tran_id,
                    Enq_id: formData.Enq_id || Enq_id1,
                    multi_loc: user?.branch
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(result, "sendwhatsapp")
            Swal.fire({
                icon: "success",
                title: "Success!",
                text: `Successfully sent message to ${formData?.whatsApp_no}. Please check your WhatsApp.`,
            });
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false)
        }
    };

    const ShareEmail = async () => {
        if (formData?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            showSideAlert("Please enter a valid Email Address", "warning");
            return;
        }

        console.log(formData?.tran_id, "sendEmail By Tran_id")
        console.log(formData?.Enq_id, "sendEmail By Enq_id")
        try {
            setIsLoading(true);
            let Enq_id1

            if (formData?.Enq_id) {
                Enq_id1 = formData?.Enq_id;
                console.log(Enq_id1, "1")
            }
            else if (formData?.Enq_id == null) {
                Enq_id1 = formData?.tran_id
                console.log(Enq_id1, "2")
            }
            else {
                Enq_id1 = formData?.tran_id
                console.log(Enq_id1, "3")
            }
            console.log(Enq_id1, "Enq_id1")

            const result = await axios.post(
                ` ${process.env.NEXT_PUBLIC_URL}/quotation/sendEmail`,
                {
                    tran_id: formData.tran_id,
                    Enq_id: formData.Enq_id || Enq_id1,
                    multi_loc: formData.loc_code
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            console.log(result, "sendEmail")

            Swal.fire({
                icon: "success",
                title: "Success!",
                text: `The email has been sent successfully to ${formData?.email}. Please check your inbox.`,
            });
        } catch (error) {

            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };





    const handleInputChange = (name: any, value: any) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }


    const validateEmail = (value: string) => {
        const regex = /^[^\s@'"`;,]+@[^\s@'"`;,]+\.[^\s@'"`;,]+$/;
        return regex.test(value);
    };

    const handleInput = (name: any, value: any) => {
        handleInputChange(name, value);
        let isValid = true;
        if (!value?.trim()) {
            isValid = true;
        } else if (name === "email") {
            isValid = validateEmail(value);
        }
        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: value?.trim() ? !isValid : true,
        }));
    };


    useEffect(() => {
        setFormData((prevData) => ({
            ...prevData,
            enq_id: "",
        }));
    }, [])


    useEffect(() => {
        if (Model) {
            const filteredArray = Model.filter((obj: any) => obj.value == formData.model);
            if (filteredArray.length > 0) {
                setFormData((prevData) => ({
                    ...prevData,
                    model_label: filteredArray[0]?.label,
                }));
            }
        }
    }, [formData.model, Model]);

    useEffect(() => {
        if (variant) {
            const filteredArray = variant.filter((obj: any) => obj.value == formData.variant);
            if (filteredArray.length > 0) {
                setFormData((prevData) => ({
                    ...prevData,
                    variant_label: filteredArray[0]?.label,
                }));
            }
        }
    }, [formData.variant, variant]);

    useEffect(() => {
        if (Color) {
            const filteredArray = Color.filter((obj: any) => obj.value == formData.color);
            if (filteredArray.length > 0) {
                setFormData((prevData) => ({
                    ...prevData,
                    color_label: filteredArray[0]?.label,
                }));
            }
        }
    }, [formData.color, Color]);

    const clearData = () => {
        setFormData({
            save: false,
            update: false,
            mailwhatsup: false,
            SaveDisable: true,
            flag: false,
            quotation_no: "",
            quotation_date: "",
            enquiry_no: "",
            date: getCurrentDate(),
            party_name: "",
            address: "",
            whatsApp_no: "",
            email: "",
            dse: "",
            tl: "",
            remark: "",
            model: "",
            variant: "",
            color: "",
            quantity: "",
            rate: "",
            consumer_offer: "",
            corporate_offer: "",
            exchange_offer: "",
            additional_offer: "",
            insurance_amount: "",
            rto_amout: "",
            mga: "",
            ew: "",
            ccp: "",
            fastag: "",
            Auto_card: "",
            other_charges: "",
            total_price: ""
        })
        setFormData(prevFormData => ({
            ...prevFormData,
            quotation_date: getCurrentDate()
        }));
        GetMaxquotation()
        maxenquiryno()

    }

    useEffect(() => {
        setFormData(prevFormData => ({
            ...prevFormData,
            quotation_date: getCurrentDate(),
            date: prevFormData?.date || getCurrentDate(), // Use existing date if available
        }));
    }, []);




    const handleBlur = (name: any, value: any) => {
        const number = parseFloat(value.replace(/[^0-9.-]/g, ''));
        const formattedValue = isNaN(number) ? '' : number.toFixed(2);
        setFormData((prevData) => ({
            ...prevData,
            [name]: formattedValue,
        }));
    };

    useEffect(() => {
        calculateTotalOnRoadPrice();
    }, [
        formData.rate,
        formData.consumer_offer,
        formData.exchange_offer,
        formData.corporate_offer,
        formData.additional_offer,
        formData.insurance_amount,
        formData.rto_amount,
        formData.mga,
        formData.ew,
        formData.ccp,
        formData.fastag,
        formData.Auto_card,
        formData.other_charges,
    ]);

    const calculateTotalOnRoadPrice = () => {
        const total =
            parseFloat(formData.rate || 0) -
            parseFloat(formData.consumer_offer || 0) -
            parseFloat(formData.exchange_offer || 0) -
            parseFloat(formData.corporate_offer || 0) -
            parseFloat(formData.additional_offer || 0) -
            parseFloat(formData.insurance_amount || 0) +
            parseFloat(formData.rto_amount || 0) +
            parseFloat(formData.mga || 0) +
            parseFloat(formData.ew || 0) +
            parseFloat(formData.ccp || 0) +
            parseFloat(formData.fastag || 0) +
            parseFloat(formData.Auto_card || 0) +
            parseFloat(formData.other_charges || 0);

        setFormData((prevData) => ({
            ...prevData,
            total_price: total.toFixed(2),
        }));
    };


    return (
        <div>
            <div className=" w-full mt-0 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10">

                <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                            Quotation
                        </div>
                        <div>
                            <Button disabled={!formData.mailwhatsup} className="mr-1 mt-1" variant={"update"} onClick={ShareEmail}>Share Email</Button>
                            <Button disabled={!formData.mailwhatsup} className="mr-1 mt-1" variant={"update"} onClick={ShareWhatApp}>Share whatApp</Button>
                            <Button className="mr-1 mt-1" variant={"print"} onClick={clearData}>New Quotation</Button>
                            <Button className="mr-1 mt-1" variant={"print"} onClick={() => { history.back() }}>Back</Button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-12   gap-1   p-2">
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Quotation No."}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name={"Enq_id"}
                            value={formData?.Enq_id}
                            redlabel="*"
                            disabled
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Quotation Date"}
                            type="date"
                            handleInputChange={handleInputChange}
                            name={"quotation_date"}
                            value={formData.quotation_date}
                            redlabel="*"
                            disabled
                        />
                    </div>

                    {/* <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Enquiry Number"}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name={"enquiry_no"}
                            value={formData.enquiry_no}
                            redlabel="*"
                            disabled
                        />
                    </div> */}

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Enquiry Date"}
                            type={"date"}
                            handleInputChange={handleInputChange}
                            name={"date"}
                            value={(formData.date)?.split('T')[0]}
                            disabled
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Party Name"}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name={"party_name"}
                            value={formData.party_name}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Address"}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name={"address"}
                            value={formData.address}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"WhatsApp Number"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"whatsApp_no"}
                            value={formData.whatsApp_no}
                            onInput={(e) => {
                                const value = e.target.value.replace(/\D/g, '');
                                e.target.value = value.slice(0, 10);
                            }}
                            redlabel="*"
                        // disabled={!formData.SaveDisable}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Email"}
                            type={"text"}
                            handleInputChange={handleInput}
                            name={"email"}
                            value={formData.email}
                            errorMessage={errors.email ? "Invalid Email Address" : ""}
                        // disabled={!formData.SaveDisable}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={"9"}
                            title={"DSE"}
                            option={DseOption}
                            name={"dse"}
                            initialValue={formData.dse?.toString()}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={"9"}
                            title={"Tl"}
                            option={TlOption}
                            name={"tl"}
                            initialValue={formData.tl?.toString()}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 md:col-span-12 lg:col-span-6 ">
                        <Ainput
                            title={"Remark"}
                            type={"text"}
                            handleInputChange={handleInputChange}
                            name={"remark"}
                            value={formData.remark}
                        />
                    </div>
                </div>
            </div>

            <div className=" w-full p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 mt-2">
                <div className="grid grid-cols-12  gap-1 p-2">
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={"9"}
                            title={"Model"}
                            option={Model}
                            name={"model"}
                            initialValue={formData.model?.toString()}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={"9"}
                            title={"Variant"}
                            option={variant}
                            name={"variant"}
                            initialValue={formData.variant?.toString()}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={"9"}
                            title={"Color"}
                            option={Color}
                            name={"color"}
                            initialValue={formData.color?.toString()}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={"9"}
                            title={"Quantity"}
                            option={quantity}
                            name={"quantity"}
                            initialValue={formData.quantity?.toString()}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Rate"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"rate"}
                            value={formData.rate}
                            className="text-right"
                            redlabel="*"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Consumer Offer (-)"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"consumer_offer"}
                            value={formData.consumer_offer}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Corporate Offer (-)"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"corporate_offer"}
                            value={formData.corporate_offer}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Exchange Offer (-)"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"exchange_offer"}
                            value={formData.exchange_offer}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Additional Offer (-)"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"additional_offer"}
                            value={formData.additional_offer}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Insurance Amount"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"insurance_amount"}
                            value={formData.insurance_amount}
                            className="text-right"
                            handleBlur={handleBlur}

                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"RTO Amount"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"rto_amount"}
                            value={formData.rto_amount}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Accessories"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"mga"}
                            value={formData.mga}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>


                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"EW"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"ew"}
                            value={formData.ew}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"CCP"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"ccp"}
                            value={formData.ccp}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Fastag"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"fastag"}
                            value={formData.fastag}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Auto Card"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"Auto_card"}
                            value={formData.Auto_card}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title={"Other Charges"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"other_charges"}
                            value={formData.other_charges}
                            className="text-right"
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-3">

                        <Ainput
                            title={"Total On Road Price"}
                            type={"number"}
                            handleInputChange={handleInputChange}
                            name={"total_price"}
                            value={formData.total_price}
                            className="text-right"
                            readOnly={true}
                            handleBlur={handleBlur}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-12 lg:col-span-6">
                        <div className="grid grid-cols-12  ">
                            <div className="lg:col-span-6 md:col-span-6 col-span-12 lg:mt-5  mt-1">
                                {!formData.flag1 && <Button variant={"save"} className="mr-2 mt-1" onClick={saveapi} disabled={!formData.SaveDisable}>Save</Button>}
                                {formData.flag1 && <>
                                    <Button variant={"update"} className="mr-2 mt-1" onClick={handelUpDate}>Update</Button>
                                    <Button variant={"save"} className="mr-2 mt-1" onClick={handlePrint}>Print</Button>
                                </>
                                }
                            </div>

                        </div>
                    </div>

                </div>
            </div>


            {/* hidden print:block */}
            <div className="hidden print:block" ref={componentRef}>
            <div className="grid grid-cols-12 items-center justify-between mt-2 text-xs font-normal w-full">
            {/* Logo */}
            <div className="col-span-2 flex items-center">
          <img
            src={companylogo}
            alt="Company Logo"
            className="h-32 w-[400px]"
            onError={(e) => (e.target.style.display = "none")}
          />
           </div>
                    <div className="col-span-12">
                        <p className="flex justify-center uppercase text-xl text-center font-medium">{company?.Comp_Name}</p>
                        <p className="flex justify-center   -mt-1">{company?.Godw_Add2}</p>
                        <p className="flex justify-center  -mt-1 ">{company?.Godw_Add1}</p>
                        <p className="flex justify-center  -mt-1">{company?.Godw_Add3}</p>
                        <p className="flex justify-center  -mt-1">{company?.Godw_Name}</p>
                    </div>
                    {/* <div className="col-span-2 flex align-text-bottom justify-center relative">
                        <ImageA alt="image" src="/images.png" className="object-contain h-full w-full mt-4 -ml-6" />
                    </div> */}
                </div>
                <div className="grid grid-cols-12 justify-between ml-4 mr-4">
                    <div className="col-span-3  justify-center">
                        <p className="flex justify-start uppercase -mt-1 ml-2 text-[12px]">Cin: - {company?.GST_No}</p>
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
                        <h1 className="text-3xl font-bold text-center mb-1">Quotation</h1>
                        <div className="mb-2">
                            <h2 className="text-xl font-semibold">Model Details</h2>
                            <table className="min-w-full bg-white border border-gray-300">
                                <tbody>
                                    <tr>
                                        <td className="border px-1 font-semibold">Quotation No.</td>
                                        <td className="border px-1">{formData?.tran_id}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">Quotation Date.</td>
                                        <td className="border px-1">{formData?.quotation_date}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">Party Name</td>
                                        <td className="border px-1">{formData?.party_name}</td>
                                    </tr>
                                    <tr>
                                        <td className="border  w-1/2 px-1 font-semibold ">Model</td>
                                        <td className="border  w-1/2 px-1">{formData.model_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">Variant</td>
                                        <td className="border px-1">{formData.variant_label} ({formData.variant})</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">Color</td>
                                        <td className="border px-1">{formData.color_label}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 font-semibold">Quantity</td>
                                        <td className="border px-1">{formData.quantity}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="mb-2">
                            <h2 className="text-xl font-semibold">Offers</h2>
                            <table className="min-w-full bg-white border border-gray-300">
                                <tbody>
                                    <tr>
                                        <td className="border w-1/2 px-1 py-1 font-semibold">Consumer Offer</td>
                                        <td className="border w-1/2 px-1 py-1  text-right">
                                            {formData?.consumer_offer ? Number(formData.consumer_offer).toFixed(2) : '0.00'}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">Corporate Offer</td>
                                        <td className="border px-1 py-1  text-right">{formData?.corporate_offer ? Number(formData?.corporate_offer).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">Exchange Offer</td>
                                        <td className="border px-1 py-1 text-right">{formData?.exchange_offer ? Number(formData?.exchange_offer).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">Additional Offer</td>
                                        <td className="border px-1 py-2 text-right">{formData?.additional_offer ? Number(formData?.additional_offer).toFixed(2) : '0.00'}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="mb-2">
                            <h2 className="text-xl font-semibold">Pricing Details</h2>
                            <table className="min-w-full bg-white border border-gray-300">
                                <tbody>
                                    <tr>
                                        <td className="border w-1/2 px-1 py-1 font-semibold">Rate</td>
                                        <td className="border  w-1/2 px-1 py-1  text-right">{formData?.rate ? Number(formData?.rate).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">Insurance Amount</td>
                                        <td className="border px-1 py-1 text-right">{formData?.insurance_amount ? Number(formData?.insurance_amount).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">RTO Amount</td>
                                        <td className="border px-1 py-1 text-right">{formData?.rto_amount ? Number(formData?.rto_amount).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">Accessories</td>
                                        <td className="border px-1 py-1  text-right">{formData?.mga ? Number(formData?.mga).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">EW</td>
                                        <td className="border px-1 py-1 text-right">{formData?.ew ? Number(formData?.ew).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">CCP</td>
                                        <td className="border px-1 py-1  text-right">{formData?.ccp ? Number(formData?.ccp).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">Fastag</td>
                                        <td className="border px-1 py-1 text-right">{formData?.fastag ? Number(formData?.fastag).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">Auto Card</td>
                                        <td className="border px-1 py-1 text-right">{formData?.Auto_card ? Number(formData?.Auto_card).toFixed(2) : '0.00'}</td>
                                    </tr>
                                    <tr>
                                        <td className="border px-1 py-1 font-semibold">Other Charges</td>
                                        <td className="border px-1 py-1 text-right">{formData?.other_charges ? Number(formData?.other_charges).toFixed(2) : '0.00'}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className=" border-gray-400  flex gap-6 justify-between">
                            <h2 className="text-xl font-semibold uppercase">Total On Road Price: - </h2>
                            <p className="text-xl font-bold text-right">{formData.total_price ? Number(formData.total_price)?.toFixed(2) : '0.00'}</p>
                        </div>

                    </div>
                    <div className="col-span-12 ml-2 mr-2 mt-1 flex justify-between">
                        <p>Created_by: - {formData?.create_by}</p>
                        <p>Printed on: - {dateTime}</p>
                    </div>
                </div>
            </div>

            <div className="hidden" ref={componentRef1}>
                <Quotationpdf dateTime={dateTime}></Quotationpdf>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
}

