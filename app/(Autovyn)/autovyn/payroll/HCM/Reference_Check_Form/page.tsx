"use client"
import { Button } from "@/components/ui/button";
import Einput from "@/components/atoms/Einput";
import Image from "next/image";
import { MouseEventHandler, useEffect, useState } from "react"
import EmpPrevious from "./EmpPrevious";
import Landlord from "./Landlord";
import RequestingParty from "./RequestingParty";
import Police from "./Police";
import Document from "./Documents";
import { useFormData } from "./Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";
import Eselect from "@/components/atoms/Eselect";
import { useSearchParams } from "next/navigation";
import FileViewer from "@/components/atoms/Fileviewer";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";



export default function ReferenceCheckForm() {

    const user = useCurrentUser();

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

    const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
        event: React.MouseEvent<HTMLButtonElement, MouseEvent>
    ) => {
        const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
        setActiveTab(tabNumber);
    };
    const [activeTab, setActiveTab] = useState<number>(1);
    const { formData, setFormData } = useFormData();
    const searchParams = useSearchParams();
    const UTD = searchParams.get("UTD");
    const [profileSrc, setProfileSrc] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [City, setCity] = useState([]);
    const [State, setState] = useState([]);
    const [dates, setDates] = useState({
        Image: null,
    });

    const handleFileChange = (event: any) => {
        const file = event.target.files[0];
        if (file) {
            const objectUrl = URL.createObjectURL(file);
            setProfileSrc(objectUrl);
            setDates((prevData) => ({
                ...prevData,
                Image: file,
            }));
        }
    };








    useEffect(() => {
        Dropdown()
    }, [])

    useEffect(() => {
        const fetchdata = async () => {
            try {
                const result = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/EmployeeReferenceDetails/setData`,
                    {
                        UTD: UTD,
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code, name: user?.name,
                        },
                    }
                );
                console.log(result, "setData");

                const data = result?.data?.MstData;
                const attachments = result?.data.res1 || [];
                const formattedAttachments = attachments.map((attachment) => ({
                    imagePath: attachment?.imagePath || "",
                    description: attachment?.description || "",
                    misspunch_inout: attachment?.misspunch_inout ?? null,
                }));

                let verificationDocs = [];
                if (data.Verification_Documents) {
                    try {
                        verificationDocs = JSON.parse(data.Verification_Documents);
                    } catch (e) {
                        console.error("Error parsing Verification_Documents:", e);
                    }
                }
                console.log(formattedAttachments, 'formattedAttachments')

                setFormData((prev) => ({
                    ...prev,
                    ...data,
                    Attachments: formattedAttachments,
                    Verification_Documents: verificationDocs,
                }));

                setProfileSrc(data.CandidateImage);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        if (UTD) {
            fetchdata();
        }
    }, [UTD]);





    const Dropdown = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/dropdown`,
                {
                    loc_code: user?.branch
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            setCity(result.data.data.district)
            setState(result.data.data.state)

        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };

    const DataSave = async () => {

        if (!formData?.CandidateName) {
            showSideAlert("Please Enter Candidate Name", "info");
            return;
        }

        if (!formData?.Date_Of_Request) {
            showSideAlert("Please Select Date Of Request", "info");
            return;
        }

        if (!formData?.MobileNo) {
            showSideAlert("Please Enter Mobile No.", "info");
            return;
        }

        if (!formData?.Email) {
            showSideAlert("Please Enter Email", "info");
            return;
        }

        if (!validateEmail(formData?.Email)) {
            showSideAlert("Email is invalid or contains restricted characters", "warning");
            return;
        }

        if (!formData?.AadharNo) {
            showSideAlert("Please Enter AadharNo", "info");
            return;
        }

        if (!formData?.PanCard) {
            showSideAlert("Please Enter PanCard No", "info");
            return;
        }

        if (!formData?.City) {
            showSideAlert("Please Select Your City ", "info");
            return;
        }
        if (!formData?.State) {
            showSideAlert("Please Select Your State ", "info");
            return;
        }

        if (!formData?.DOB) {
            showSideAlert("Please Select Your DOB ", "info");
            return;
        }

        if (!formData?.PositionAppliedFor) {
            showSideAlert("Please Enter Position Applied For", "info");
            return;
        }

        if (!formData?.CandidateAddress) {
            showSideAlert("Please Enter Address", "info");
            return;
        }

        if (!dates.Image) {
            showSideAlert("Please add an Profile image", "info");
            return;
        }

        if (!formData?.ReferenceEmail) {
            showSideAlert("Fill the Email input with the Email in the 'Emp Previous Reference Check' tab,", "info");
            return;
        }

        if (!validateEmail(formData?.ReferenceEmail)) {
            showSideAlert("Email is invalid or contains restricted characters", "warning");
            return;
        }

        if (!formData?.LandlordEmail) {
            showSideAlert("Fill the Email input with the Email in the 'Landlord Reference Check' tab,", "info");
            return;
        }

        if (!validateEmail(formData?.LandlordEmail)) {
            showSideAlert("Email is invalid or contains restricted characters", "warning");
            return;
        }

        try {
            // Upload image first
            const fileExtension = dates.Image.name.split(".").pop().toLowerCase();
            console.log(fileExtension, 'fileExtension')
            const allowedExtensions = ["jpg", "jpeg", "png", "gif", "jfif", "tiff", "tif", "bmp", "webp", "avif",];

            if (!allowedExtensions.includes(fileExtension)) {
                showSideAlert("Only Images are allowed", "info");
                return;
            }

            const formdata2 = new FormData();
            formdata2.append("name", user?.name);
            formdata2.append("Image", dates.Image);

            const imageResult = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/EmployeeReferenceDetails/uploadedImage`,
                formdata2,

                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );

            formData.CandidateImage = imageResult.data;
            console.log(formData, "formdata");


            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/EmployeeReferenceDetails/InsertData`,
                {
                    ...formData,
                    Created_By: user?.name,
                    Loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );

            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Data Save successfully.",
            });
            setFormData({})
            setProfileSrc(null);
            setDates({ Image: null });



        } catch (error) {
            Swal.fire({
                icon: "error",
                title: `${error.response?.data.Message}`,
            });
            console.error("Error saving data:", error);
        }
    }





    const Update = async () => {

        console.log(formData, "update");



        if (!formData?.CandidateName) {
            showSideAlert("Please Enter Candidate Name", "info");
            return;
        }

        if (!formData?.Date_Of_Request) {
            showSideAlert("Please Select Date Of Request", "info");
            return;
        }

        if (!formData?.MobileNo) {
            showSideAlert("Please Enter Mobile No.", "info");
            return;
        }

        if (!formData?.Email) {
            showSideAlert("Please Enter Email", "info");
            return;
        }

        if (!formData?.AadharNo) {
            showSideAlert("Please Enter AadharNo", "info");
            return;
        }

        if (!formData?.PanCard) {
            showSideAlert("Please Enter PanCard No", "info");
            return;
        }

        if (!formData?.City) {
            showSideAlert("Please Select Your City ", "info");
            return;
        }
        if (!formData?.State) {
            showSideAlert("Please Select Your State ", "info");
            return;
        }

        if (!formData?.DOB) {
            showSideAlert("Please Select Your DOB ", "info");
            return;
        }

        if (!formData?.PositionAppliedFor) {
            showSideAlert("Please Enter Position Applied For", "info");
            return;
        }

        if (!formData?.CandidateAddress) {
            showSideAlert("Please Enter Address", "info");
            return;
        }

        if (!formData?.CandidateImage) {
            showSideAlert("Please add an image", "info");
            return;
        }

        if (!formData?.ReferenceEmail) {
            showSideAlert("Fill the Email input with the Email in the 'Emp Previous Reference Check' tab,", "info");
            return;
        }

        if (!formData?.LandlordEmail) {
            showSideAlert("Fill the Email input with the Email in the 'Landlord Reference Check' tab,", "info");
            return;
        }

        try {
            const result = await axios.post(
                ` ${process.env.NEXT_PUBLIC_URL}/EmployeeReferenceDetails/UpdateData`,
                {
                    ...formData,
                    UTD: UTD,
                    // Created_By: user?.name,
                    // Loc_code: user?.branch,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Data Update successfully.",
            });
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };



    const ShareEmail = async () => {
        console.log(formData?.ReferenceEmail, "ReferenceEmail");

        if (!formData.ReferenceEmail) {
            showSideAlert("Please Enter your Email ID.", "warning");
            return;
        }
        setIsLoading(true);
        try {

            const result = await axios.post(
                ` ${process.env.NEXT_PUBLIC_URL}/EmployeeReferenceDetails/EmpReferenceEmail`,
                {
                    UTD: UTD,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result, "EndReferenceEmail");


            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Email sent successfully.",
            });
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };

    const ShareEmailLandlord = async () => {
        console.log(formData?.LandlordEmail, "LandlordEmail");
        if (!formData?.LandlordEmail) {
            showSideAlert("Fill the Email", "info");
            return;
        }
        console.log(formData?.LandlordEmail, "LandlordEmail");

        setIsLoading(true);
        try {

            const result = await axios.post(
                ` ${process.env.NEXT_PUBLIC_URL}/EmployeeReferenceDetails/EmpLandlordEmail`,
                {
                    UTD: UTD,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result, "EmpLandlordEmail");


            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Email sent successfully.",
            });
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };



    const ShareEmailRequestingParty = async () => {

        console.log(formData?.NewCompanyEmail, "NewCompanyEmail");
        return;

        setIsLoading(true);
        try {

            const result = await axios.post(
                ` ${process.env.NEXT_PUBLIC_URL}/EmployeeReferenceDetails/EmpRequestingEmail`,

                {
                    UTD: UTD,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result, "EndReferenceEmail");


            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Email sent successfully.",
            });
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };





    const Refresh = () => {
        window.location.reload()


    }

    const [errors, setErrors] = useState({});
    const validateEmail = (value: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(value);
    };

    const handleInputChange = (name: string, value: string) => {
        let isValid = true;
        if (name == "AadharNo") {
            if (!/^\d{0,12}$/.test(value)) return;
            value = value.replace(/\D/g, "");
        }

        if (name == "MobileNo") {
            if (!/^\d{0,10}$/.test(value)) return;
            value = value.replace(/\D/g, "");
        }
        if (name == "Email") {
            isValid = validateEmail(value);
        }
        if (name == "PanCard") {
            if (!/^[A-Za-z0-9]{0,10}$/.test(value)) return;
            value = value.replace(/[^A-Za-z0-9]/g, "");
            value = value.toUpperCase();
        }
        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: value?.trim() ? !isValid : true,
        }));

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    return (
        <div>
            <div>
                <div className="rounded-t bg-white mb-1 px-1 py-1 w-full dark:bg-primary dark:bg-opacity-10">
                <div className="flex flex-col sm:flex-row items-center justify-between px-4">
                        {/* <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                            Candidate personal Information
                        </h1> */}


                        <div className="rounded-t bg-white dark:bg-dark   px-6 py-1">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="px-1 font-semibold text-base lg:text-xl text-pretty ">
                                    <div className="flex ">
                                        <FaUsers size={34} className="mt-1" title="Payroll" />
                                        <MediumTitle text="Candidate personal Information" />

                                    </div>

                                </div>

                            </div>
                        </div>
                        <div className="mt-2 sm:mt-0">
                            {!UTD && <Button className="ml-1" variant={"save"} onClick={DataSave}>Save</Button>}
                            {UTD && <Button className="ml-1" variant={"update"} onClick={Update}>Update</Button>}
                            <Button className="ml-1" variant={"outline"} onClick={Refresh}>Refresh</Button>
                            <Button className="ml-1" variant={"print"} onClick={() => window.history.back()} >Back</Button>

                        </div>
                    </div>

                </div>


                <div className="grid grid-cols-12   rounded-md  shadow-md">
                    <div className="col-span-12 xl:col-span-10 ">
                        <div className="grid grid-cols-12 gap-x-4 rounded-lg">

                            <div className="col-span-12  xl:col-span-3 md:col-span-6  ">
                                <Einput
                                    type="text"
                                    name="CandidateName"
                                    title="Candidate Name"
                                    value={formData?.CandidateName}
                                    handleInputChange={handleInputChange}
                                              redlabel={"*"}
                                />
                            </div>

                            <div className="col-span-12 xl:col-span-3 md:col-span-6  ">
                                <Einput
                                    type="date"
                                    name="Date_Of_Request"
                                    title="Date Of Request"
                                    value={formData?.Date_Of_Request?.split("T")[0]}
                                    handleInputChange={handleInputChange}
                                              redlabel={"*"}

                                />
                            </div>

                            <div className="col-span-12 xl:col-span-3 md:col-span-6 ">
                                <Einput
                                    type="number"
                                    name="MobileNo"
                                    title="Mobile Number"
                                    value={formData?.MobileNo}
                                    handleInputChange={handleInputChange}
                                    redlabel={"*"}

                                />
                            </div>
                            <div className="col-span-12 xl:col-span-3 md:col-span-6 ">
                                <Einput
                                    type="text"
                                    name="Email"
                                    title="Email"
                                    value={formData?.Email?.trim()}
                                    errorMessage={errors.Email ? "Invalid Email Address" : ""}
                                    handleInputChange={handleInputChange}
          redlabel={"*"}
                                />
                            </div>
                            <div className="col-span-12 xl:col-span-3 md:col-span-6 ">
                                <Einput
                                    type="number"
                                    name="AadharNo"
                                    title="Aadhar No."
                                    value={formData?.AadharNo}
                                    handleInputChange={handleInputChange}
                                              redlabel={"*"}

                                />
                            </div>
                            <div className="col-span-12 xl:col-span-3 md:col-span-6 ">
                                <Einput
                                    type="text"
                                    name="PanCard"
                                    title="Pan Card No."
                                    value={formData?.PanCard}
                                    handleInputChange={handleInputChange}
                                              redlabel={"*"}
                                />
                            </div>
                            <div className="col-span-12 xl:col-span-3 md:col-span-6 ">
                                <Eselect
                                    h={"8"}
                                    title={"City"}
                                    option={City}
                                    name={"City"}
                                    initialValue={formData.City}
                                    handleInputChange={handleInputChange}
                                              redlabel={"*"}

                                />

                            </div>
                            <div className="col-span-12 xl:col-span-3 md:col-span-6 ">
                                <Eselect
                                    h={"8"}
                                    title={"State"}
                                    option={State}
                                    name={"State"}
                                    initialValue={formData.State}
                                    handleInputChange={handleInputChange}
                                              redlabel={"*"}
                                />
                            </div>


                            <div className="col-span-12 xl:col-span-3 md:col-span-6 ">
                                <Einput
                                    type="date"
                                    name="DOB"
                                    title="DOB"
                                    value={formData?.DOB}
                                    handleInputChange={handleInputChange}
                                              redlabel={"*"}

                                />
                            </div>
                            <div className="col-span-12 xl:col-span-3 md:col-span-6 ">
                                <Einput
                                    type="text"
                                    name="PositionAppliedFor"
                                    title="Position Applied For"
                                    value={formData?.PositionAppliedFor}
                                    handleInputChange={handleInputChange}
                                              redlabel={"*"}

                                />
                            </div>

                            <div className="col-span-12 xl:col-span-6 md:col-span-6 sm:col-span-12 ">
                                <Einput
                                    type="text"
                                    name="CandidateAddress"
                                    title="Address"
                                    value={formData?.CandidateAddress}
                                    handleInputChange={handleInputChange}
                                              redlabel={"*"}

                                />
                            </div>


                        </div>
                    </div>

                    <div className="col-span-12 xl:col-span-2  p-2">
                        <label className="flex h-40 items-center bg-white dark:bg-primary dark:bg-opacity-10 justify-center rounded-lg cursor-pointer ">
                            {!profileSrc ? (
                                <span className="text-gray-500 dark:text-gray-400">
                                    <svg
                                        className="w-6 h-6 flex ml-[39px] text-yellow text-gray-800 dark:text-white"
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    <span className=" ">Upload Image</span>
                                </span>
                            ) : (
                                <Image
                                    width={80}
                                    height={80}
                                    src={profileSrc}
                                    alt="Uploaded"
                                    className="w-full h-full object-center rounded-lg"

                                />
                            )}
                            <input
                                id="imageInput"
                                type="file"

                                title="upload Document"
                                name="uploadDoc"
                                onChange={(event) => handleFileChange(event)}
                                className="hidden"

                            />
                        </label>
                        {profileSrc && (
                            <div className="flex">
                                <FileViewer fileLink={profileSrc} />
                            </div>
                        )}

                    </div>


                </div>

                <div className="grid grid-cols-12 w-full mt-1">
                    <div className="col-span-12 w-full h-auto flex flex-wrap justify-between bg-white dark:bg-primary dark:bg-opacity-10 shadow rounded ">

                        <button
                            className={`ml-1 px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${activeTab === 1 ? "bg-primary bg-opacity-70 text-white" : "text-black dark:text-white"
                                }`}
                            data-tab-number="1"
                            onClick={handleTabClick}
                        >
                            Documents
                        </button>

                        <button
                            className={`ml-1 px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${activeTab === 2 ? "bg-primary bg-opacity-70 text-white" : "text-black dark:text-white"
                                }`}
                            data-tab-number="2"
                            onClick={handleTabClick}
                        >
                            Emp Previous Reference Check
                        </button>

                        <button
                            className={`ml-1 px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${activeTab === 3 ? "bg-primary bg-opacity-70 text-white" : "text-black dark:text-white"
                                }`}
                            data-tab-number="3"
                            onClick={handleTabClick}
                        >
                            Landlord Reference Check
                        </button>

                        <button
                            className={`ml-1 px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${activeTab === 4 ? "bg-primary bg-opacity-70 text-white" : "text-black dark:text-white"
                                }`}
                            data-tab-number="4"
                            onClick={handleTabClick}
                        >
                            Requesting Party Information
                        </button>

                        <button
                            className={`ml-1 px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${activeTab === 5 ? "bg-primary bg-opacity-70 text-white" : "text-black dark:text-white"
                                }`}
                            data-tab-number="5"
                            onClick={handleTabClick}
                        >
                            Police Verification
                        </button>

                    </div>
                </div>

                <div>
                    {activeTab === 1 && <Document />}
                    {activeTab === 2 && <EmpPrevious ShareEmail={ShareEmail} />}
                    {activeTab === 3 && <Landlord ShareEmailLandlord={ShareEmailLandlord} />}
                    {activeTab === 4 && <RequestingParty ShareEmailRequestingParty={ShareEmailRequestingParty} />}
                    {activeTab === 5 && <Police />}

                </div>


            </div>
        </div>
    )
}