"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useFormData1 } from "./Context/FormDataContext";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const Docupload = () => {
  const user = useCurrentUser();
  const { formData1, setFormData1 } = useFormData1();
  const { toast } = useToast();
  const handleFileChange = async (event, index, arrayKey) => {
    const file = event.target.files[0];
    if (file) {
      await updateDataImage(file, index, arrayKey);
    }
  };
  const updateDataImage = async (file, index, arrayKey) => {
    if (!file) {
      toast({
        title: "Select Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formData2 = new FormData();
      formData2.append("name", user?.name);
      formData2.append("Image", file);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );

      setFormData1((prev) => {
        // Initialize the array if it's undefined
        const updatedArray = [...(prev[arrayKey] || [])];
        updatedArray[index] = result.data;
        return { ...prev, [arrayKey]: updatedArray };
      });

      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data.Message || 'Upload failed'}`,
        variant: "destructive",
      });
      console.error("Error uploading image:", error);
    }
  };

  return (
    <div className="grid grid-cols-12 pt-4 gap-2">
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2"
        >
          <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex">
            <label className="flex w-full h-32 sm:h-40 md:h-44 lg:h-56 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
              {formData1?.ImgSourseArray?.[index] ? (
                <Image
                  width={80}
                  height={80}
                  src={`https://erp.autovyn.com/backend/fetch?filePath=${formData1?.ImgSourseArray[index]}`}
                  alt={`Uploaded`}
                  className="w-full h-full object-fill rounded-lg"
                />
              ) : (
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
              )}
              <input
                type="file"
                className="hidden"
                accept="image/png, image/jpeg, image/jpg"
                onChange={(event) => handleFileChange(event, index, 'ImgSourseArray')}
              />
            </label>
          </div>
        </div>
      ))}
    </div>

  );
};

export default Docupload;
