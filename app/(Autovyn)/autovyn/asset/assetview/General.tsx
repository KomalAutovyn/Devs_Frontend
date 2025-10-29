"use clinet";
import Ainput from "@/components/atoms/Input";
import ATextArea from "@/components/atoms/textArea";
import React, { useEffect, useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import Image from "next/image";
import SelectSearch from "@/components/atoms/Select";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const ImageSlider = () => {
  const user = useCurrentUser();
  const [currentIndex, setCurrentIndex] = useState(0);
  const { formData, setFormData } = useFormData();
  const [UOM1, setUOM1] = useState([]);
  const branchapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/UOM`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setUOM1(result.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    branchapi();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === formData?.Attachments.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? formData?.Attachments.length - 1 : prevIndex - 1
    );
  };
  const handleInputChange = (name: any, value: any) => {
    setFormData((prevState) => ({
      ...prevState,
      General: {
        ...prevState.General,
        [name]: value,
      },
    }));
  };
  const AssetStatus = [
    { value: 1, label: "ASSET CREATION" },
    { value: 2, label: "ASSET PURCHASED" },
    { value: 3, label: "ASSET ISSUE" },
    { value: 4, label: "ASSET BRANCH TRANSFER" },
    { value: 5, label: "ASSET UNDER MAINTENANCE" },
    { value: 6, label: "ASSET SCRAP" },
  ];
  const itemtype = [
    { value: "1", label: "Parts" },
    { value: "2", label: "Service" },
    { value: "3", label: "Capital Goods" },
  ];

  return (
    <div className="grid grid-cols-12 gap-2 mt-2">
      <div className="col-span-12 md:col-span-6 sm:col-span-12 dark:bg-primary dark:bg-opacity-10 shadow rounded">
        <div className="grid grid-cols-12 p-2 gap-2">
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <Ainput
              title={"Asset Serial No."}
              type={"text"}
              name="Serial_No"
              className={formData.IshighlightInput ? "bg-yellow" : ""}
              disabled={formData.IsDisabled}
              value={formData.General.Serial_No}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <SelectSearch
              title={"Asset Status"}
              options={AssetStatus}
              name="Asset_Status"
              className={formData.IshighlightInput ? "bg-yellow" : ""}
              disabled={formData.IsDisabledAssetStatus || formData.IsDisabled}
              selectedValue={formData.General.Asset_Status?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <div className="col-span-12 md:col-span-6 sm:col-span-12">
              <Ainput
                title={"HSN CODE"}
                type={"number"}
                name="Asset_Nature"
                className={formData.IshighlightInput ? "bg-yellow" : ""}
                disabled={formData.IsDisabled}
                value={formData.General.Asset_Nature}
                handleInputChange={handleInputChange}
              />
            </div>

            {/* <Ainput
              title={"Asset Nature"}
              type={"text"}
              name="Asset_Nature"
              value={formData.General.Asset_Nature}
              handleInputChange={handleInputChange}
            /> */}
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <Ainput
              title={"Opening Date"}
              type={"date"}
              name="Due_Date"
              value={formData.General.Due_Date?.slice(0, 10)}
              handleInputChange={handleInputChange}
              redlabel="*"
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <SelectSearch
              title={"ITEM TYPE"}
              options={itemtype}
              name="ITEM_TYPE"
              className={formData.IshighlightInput ? "bg-yellow" : ""}
              disabled={formData.IsDisabled}
              selectedValue={formData.General.ITEM_TYPE?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <Ainput
              title={"MRP"}
              type={"number"}
              name="MRP"
              value={formData.General.MRP}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <Ainput
              title={"Price"}
              type={"number"}
              name="Price"
              value={formData.General.Price}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <SelectSearch
              title={"UNIT OF MEASUREMENT"}
              options={UOM1}
              name="UOM1"
              className={formData.IshighlightInput ? "bg-yellow" : ""}
              disabled={formData.IsDisabled}
              selectedValue={formData.General.UOM1?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-12 sm:col-span-12">
            <ATextArea
              rows={1}
              className="w-full dark:bg-primary dark:bg-opacity-10"
              title="Notes"
              name="Notes"
              value={formData.General.Notes}
              handleInputChange={handleInputChange}
            />
          </div>
          {/* <div className="col-span-12 md:col-span-12 sm:col-span-12">
            <Image
              height={10}
              width={40}
              src={formData?.General?.BarCode || ""}
              alt="QR Code"
              className="w-full object-contain bg-white rounded"
            />
          </div> */}
        </div>
      </div>
      <div className="col-span-12 md:col-span-3 sm:col-span-12 bg-white dark:bg-primary dark:bg-opacity-10 shadow rounded ">
        <Image
          height={10}
          width={50}
          src={formData?.General?.QRCode || ""}
          alt="QR Code"
          className="w-full object-contain"
        />
      </div>
      <div className="col-span-12 md:col-span-3 sm:col-span-12 bg-white dark:bg-primary dark:bg-opacity-10 shadow rounded p-4">
        {formData?.Attachments.length > 0 && (
          <div className="relative">
            <Image
              height={20}
              width={30}
              src={`https://erp.autovyn.com/backend/fetch?filePath=${
                formData?.Attachments ? formData?.Attachments[currentIndex] : []
              }`}
              alt={`Slide ${currentIndex + 1}`}
              className="w-full h-[300px] object-contain rounded"
            />
            <button
              onClick={prevSlide}
              className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-primary dark:bg-primary dark:bg-opacity-10 dark:bg-gray-800 text-black dark:text-white p-2 rounded-full shadow-md"
            >
              ❮
            </button>
            <button
              onClick={nextSlide}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-primary dark:bg-primary dark:bg-opacity-10 dark:bg-gray-800 text-black dark:text-white p-2 rounded-full shadow-md"
            >
              ❯
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageSlider;
