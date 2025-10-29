"use client";

import { useEffect, useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";
import HashloaderComponent from "@/components/Templates/hashloader";

export default function CustomerFeedback() {
    const user = useCurrentUser();
    const { formData, setFormData } = useFormData();
    const [isLoading, setIsLoading] = useState(false);
    const [feedbackList, setFeedbackList] = useState([]);

    function showSideAlert(message: any, type: any) {
        const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
        });
        Toast.fire({ icon: type, title: message });
    }

    useEffect(() => {
        ViewFeedbackQuestions();
    }, []);

    const ViewFeedbackQuestions = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/ViewFeedbackQuestions`,
                { loc_code: user?.branch },
                { headers: { compcode: user?.Comp_Code, name: user?.name } }
            );
            setFeedbackList(result?.data?.data || []);
        } catch (error) {
            console.error("Error:", error);
            showSideAlert(error?.response?.data?.message || "Error loading feedback questions", "error");
        } finally {
            setIsLoading(false);
        }
    };

    const handleRadioChange = (UTD: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            CustomerFeedback: {
                ...(prev.CustomerFeedback || {}),
                [UTD]: value,
            },
        }));
    };

    return (
        <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2 px-2 py-4">
            <div className="col-span-12 md:col-span-12">
                <h2 className="text-lg font-bold mb-4">Customer Feedback</h2>
                <div className="relative overflow-x-auto max-h-[250px] overflow-y-auto">
                    <table className="min-w-full table-auto border border-gray-300">
                        <thead className="bg-white sticky top-0 z-10  dark:bg-input">
                            <tr>
                                <th className="border px-4 text-left">ID</th>
                                <th className="border px-4 text-left">Question</th>
                                <th className="border px-4 text-center">Yes</th>
                                <th className="border px-4 text-center">No</th>
                            </tr>
                        </thead>
                        <tbody>
                            {feedbackList.map((item,index) => (
                                <tr key={item.UTD}>
                                    <td className="border px-4">{index+1}</td>
                                    <td className="border px-4">{item.Questions}</td>
                                    <td className="border px-4 text-center">
                                        <input
                                            type="radio"
                                            name={`feedback-${item.UTD}`}
                                            value="Yes"
                                            checked={formData?.CustomerFeedback?.[item.UTD] === "Yes"}
                                            onChange={() => handleRadioChange(item.UTD, "Yes")}
                                            className="scale-125"
                                        />
                                    </td>
                                    <td className="border px-4 text-center">
                                        <input
                                            type="radio"
                                            name={`feedback-${item.UTD}`}
                                            value="No"
                                            checked={formData?.CustomerFeedback?.[item.UTD] === "No"}
                                            onChange={() => handleRadioChange(item.UTD, "No")}
                                            className="scale-125"
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <HashloaderComponent isLoading={isLoading} />
            </div>
        </div>
    );
}