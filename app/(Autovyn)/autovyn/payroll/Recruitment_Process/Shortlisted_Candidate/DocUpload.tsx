"use client";
import React, { useEffect, useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import Image from "next/image";
import FileViewer from "@/components/atoms/Fileviewer";
import { FaRegFilePdf } from "react-icons/fa6";

const Docupload = ({flag}) => {


  const [flageData, setflageDataData] = useState<boolean>(false); // Initialize state as false

  useEffect(() => {
    // Check if flageData is equal to 'true'
    if (flag == "true") {
      console.log("run if condition");
      setflageDataData(false); // Convert flageData value to true if it's 'true'
    } else {
      console.log("run else condition");
      setflageDataData(true); // Otherwise, set it to false
    }
  }, [flag]); // Dependency array, rerun when flageData changes

  // Log flageData after it updates
  useEffect(() => {
    console.log(flageData, "flageData", typeof flageData); // Log the updated flageData
  }, [flageData]); // Runs when flageData changes



  const { formData, setFormData } = useFormData();
  const [imageSrc, setImageSrc] = useState<(string | null)[]>(Array(6).fill(null));
  const [imageFiles, setImageFiles] = useState<(File | null)[]>(Array(6).fill(null));

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = event.target.files?.[0];
    if (file) {
      const newImageFiles = [...imageFiles];
      newImageFiles[index] = file;
      setImageFiles(newImageFiles);

      const reader = new FileReader();
      reader.onload = (e) => {
        const newImageSrc = [...imageSrc];
        newImageSrc[index] = e.target?.result as string;
        setImageSrc(newImageSrc);
        console.log(`Image at index ${index} updated:`, newImageSrc[index]);
      };

      if (file.type.startsWith("image/")) {
        reader.readAsDataURL(file);
      } else if (file.type === "application/pdf") {
        const newImageSrc = [...imageSrc];
        newImageSrc[index] = URL.createObjectURL(file);  
        setImageSrc(newImageSrc);
        console.log(`PDF at index ${index} updated:`, newImageSrc[index]);
      }
    }
  };

  useEffect(() => {
    if (formData?.images) {
      const initialImageSrc = Array(6).fill(null);
      formData.images.forEach((image, idx) => {
        if (image.path) {
          initialImageSrc[idx] = `https://erp.autovyn.com/backend/fetch?filePath=${image.path}`;
        } else if (image.File_Name) {
          initialImageSrc[idx] = `https://erp.autovyn.com/backend/fetch?filePath=${image.File_Name}`;
        }
      });
      setImageSrc(initialImageSrc);
    }
  }, [formData?.images]);

  useEffect(() => {
    setFormData((prevRow) => ({
      ...prevRow,
      ImgSourseArray: imageFiles,
    }));
  }, [imageFiles, setFormData]);

  return (
    <div className="relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 bg-slate-300 pt-4 gap-4">
        {[2, 3, 4].map((index) => (
          <div key={index}>
            <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
              <label
                className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
              >
                {imageSrc[index] ? (
                  <Image
                    width={80}
                    height={80}
                    src={imageSrc[index]!}
                    alt="Uploaded Images"
                    className="w-full h-full object-fill rounded-lg"
                  disabled={flageData}

                  />
                ) : (
                  <span className="flex flex-col items-center text-gray-500 dark:text-gray-400">
                    <svg
                      className="w-9 h-9 text-gray-800 dark:text-white text-save"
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
                    <span className="mt-2 text-b600">Upload Image</span>
                  </span>
                )}
                <input
                  type="file"
                  className="hidden"
                  name="images"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={(event) => handleFileChange(event, index)}
                  disabled={flageData}

                />
              </label>
            </div>
            {imageSrc[index] && (
              <div className="mt-1 text-center">
                <FileViewer  fileLink={imageSrc[index]!} />
              </div>
            )}
          </div>
        ))}
      {[1, 5].map((index) => (
          <div key={index}>
            <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
              <label className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 flex-col items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                {imageSrc[index] ? (
                  <>
                    {imageSrc[index].endsWith(".pdf") ? (
                      <iframe
                        src={imageSrc[index]!}
                        className="w-full h-full rounded-lg mb-2"
                        title={`PDF Preview - ${index}`}
                      ></iframe>
                    ) : (
                      <div className="flex flex-col items-center justify-center">
                        <FaRegFilePdf size={30} className="text-green mb-2" />
                        <span className="font-medium text-primary dark:text-primary capitalize">
                          Upload PDF
                        </span>
                      </div>
                    )}

                    {/* FileViewer button below iframe */}
                    <FileViewer
                      fileLink={imageSrc[index]!}
                      celldata={
                        <span className="font-medium text-primary dark:text-primary capitalize hover:underline">
                          View PDF
                        </span>
                      }
                      disabled={flageData}
                    />
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center">
                    <FaRegFilePdf size={30} className="text-gray-400 mb-2" />
                    <span className="font-medium text-gray-400 capitalize">
                      Upload PDF
                    </span>
                  </div>
                )}

                <input
                  type="file"
                  className="hidden"
                  name="images"
                  accept="application/pdf"
                  onChange={(event) => handleFileChange(event, index)}
                  disabled={flageData}
                />
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Docupload;
