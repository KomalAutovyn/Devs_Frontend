"use client";
import Ainput from "@/components/atoms/Input";
import ATextArea from "@/components/atoms/textArea";
import { useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import Image from "next/image";
import FileViewer from "@/components/atoms/Fileviewer";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";

export default function Document() {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const { toast } = useToast();
  const [descriptions, setDescriptions] = useState(new Array(6).fill(""));

  const handleFileChange = async (event, docId, index) => {
    const file = event.target.files[0];
    if (file) {
      await updatedataimage(file, docId, index);
    }
  };

  const updatedataimage = async (file, docId, index) => {
    if (!file) {
      toast({
        title: "Select Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formdata1 = new FormData();
      formdata1.append("UTD", formData?.IcmMst?.TRAN_ID);
      formdata1.append("name", user?.name);
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("Image_Index", docId); // insert using document ID
      formdata1.append("Image", file);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/uploadedImage`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            token: user?.email,
          },
        }
      );

      const updatedAttachments = [...(formData.ImgSourseArray || [])];
      updatedAttachments[index] = {
        imagePath: result.data,
      };

      setFormData((prev) => ({
        ...prev,
        ImgSourseArray: updatedAttachments,
      }));

      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data?.Message || "Upload failed"}`,
        variant: "destructive",
      });
      console.error("Error uploading image:", error);
    }
  };

  const documents = [
    { id: 2, label: "PAN Card" },
    { id: 3, label: "Aadhar Card" },
    { id: 9, label: "Corporate Document - 1" },
    { id: 14, label: "Corporate Document - 2" },
    { id: 10, label: "Finance Delivery Order" },
    { id: 11, label: "Sale Covering Letter" },
    { id: 12, label: "Exchange Document - 1" },
    { id: 14, label: "Exchange Document - 2" },
  ];

  return (
    <div className="grid grid-cols-12 pt-4 gap-2">
      {documents.map(({ id, label }, index) => (
        <div
          key={id}
          className="col-span-12 lg:col-span-3 md:col-span-6 sm:col-span-12"
        >
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {label}
          </p>
          <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex flex-col items-center">
            <label className="flex w-full h-32 sm:h-40 md:h-44 lg:h-56 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
              {!formData?.ImgSourseArray?.[index] ? (
                <span className="text-gray-500 dark:text-gray-400">
                  <svg
                    className="w-6 h-6 text-gray-800 dark:text-white"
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
                  <span className="ml-[-30px]">Upload Image</span>
                </span>
              ) : (
                <Image
                  width={80}
                  height={80}
                  src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.ImgSourseArray?.[index]?.imagePath}`}
                  alt="Uploaded"
                  className="w-full h-full object-fill rounded-lg"
                />
              )}

              <input
                type="file"
                className="hidden"
                accept="image/png, image/jpeg, image/jpg"
                onChange={(event) => handleFileChange(event, id, index)}
              />
            </label>
          </div>
        </div>
      ))}
    </div>
  );
}
