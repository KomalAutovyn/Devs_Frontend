"use client";
import React, { useEffect, useState } from "react";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import dynamic from "next/dynamic";
import { AiOutlineAudit } from "react-icons/ai";

const ChartCard = dynamic(() => import("./chartcard"), { ssr: false });
const Page = () => {
  const [isClicked, setIsClicked] = useState(false);
  const [availableAssetCategory, setAvailableAssetCategory] = useState([]);
  const [availableAssetCategorySub, setAvailableAssetCategorySub] = useState(
    []
  );
  const [availableAssetCategoryAsset, setAvailableAssetCategoryAsset] =
    useState([]);
  const [visibleCards, setVisibleCards] = useState([]);
  const user = useCurrentUser();
  const [showSub, setShowSub] = useState(false);
  const [showAsset, setShowAsset] = useState(false);

  useEffect(() => {
    handleDashboard();
  }, []);

  useEffect(() => {
    setVisibleCards([]);
    if (!showSub && !showAsset) {
      animateCards(availableAssetCategory);
    } else if (showSub && !showAsset) {
      animateCards(availableAssetCategorySub);
    } else {
      animateCards(availableAssetCategoryAsset);
    }
  }, [
    availableAssetCategory,
    availableAssetCategorySub,
    availableAssetCategoryAsset,
    showSub,
    showAsset,
  ]);

  const handleDashboard = async () => {
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/Assetdashboard`,
        {
          branch: user?.branch || 1,
          user_code: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setAvailableAssetCategory(response.data.Available_Asset_Category);
    } catch (err) {
      console.log(err);
    } finally {
      setIsClicked(false);
    }
  };

  const showSubCategory = async (category) => {
    if (!showAsset) {
      setIsClicked(true);
      try {
        const url = showSub
          ? `${process.env.NEXT_PUBLIC_URL}/Asset/AssetdashboardSubCategoryWise`
          : `${process.env.NEXT_PUBLIC_URL}/Asset/AssetdashboardCategoryWise`;
        const response = await axios.post(
          url,
          {
            branch: user?.branch || 1,
            subCategory: category,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );

        if (showSub) {
          setAvailableAssetCategoryAsset(
            response.data.Available_Asset_Category
          );
          setShowAsset(true);
        } else {
          setAvailableAssetCategorySub(response.data.Available_Asset_Category);
          setShowSub(true);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setIsClicked(false);
      }
    }
  };

  const animateCards = (categoryData) => {
    setVisibleCards([]);
    categoryData.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards((prevVisible) => [...prevVisible, index]);
      }, index * 200);
    });
  };

  const renderDataCard = (
    title,
    icon,
    currentValue,
    subCategory,
    color,
    index,
    type
  ) => {
    const isVisible = visibleCards.includes(index);
    return (
      <div
        key={title}
        className={`col-span-12 cursor-pointer lg:col-span-3 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg p-3 shadow-md flex items-center gap-4 transition-transform transform hover:scale-105 hover:shadow-lg duration-300 ease-out fade-in ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
        style={{
          borderBottom: `4px solid ${color}`,
        }}
        onClick={() => showSubCategory(subCategory)}
      >
        <div className="flex items-start w-1/2">
          <Image
            src={`https://erp.autovyn.com/backend/fetch?filePath=${icon}`}
            alt={title}
            height={50}
            width={100}
            className="rounded-lg shadow-lg object-cover"
            style={{
              border: `2px solid ${color}`,
              width: "100px",
              height: "50px",
              objectFit: "cover",
            }}
          />
        </div>
        <div className="flex items-center justify-center w-2/5 px-2">
          <p className="text-gray-600 dark:text-gray-400 uppercase font-semibold text-ellipsis whitespace-nowrap text-sm">
            {title}
          </p>
        </div>
        <div className="flex items-end justify-end w-1/6 text-right">
          <p
            className="text-2xl uppercase font-bold text-ellipsis whitespace-nowrap"
            style={{ color }}
          >
            {currentValue}
          </p>
        </div>
      </div>
    );
  };

  const getRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-4 p-4">
      <section className="bg-blueGray-50 col-span-12">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col break-words w-full bg-blueGray-100 border-0">
          <div className="rounded-t items-center bg-white flex dark:bg-dark px-6 rounded-lg shadow justify-between">
            <div className="flex items-center justify-start py-1 ">
              <AiOutlineAudit
                size={28}
                className="text-gray-700 dark:text-gray-300"
              />
              <MediumTitle
                text={
                  showSub && !showAsset
                    ? "SubCategory Wise In Stock Asset"
                    : showAsset
                    ? "In Stock Asset"
                    : "Category Wise In Stock Asset"
                }
              />
            </div>

            <div className="gap-x-4 space-x-4">
              {showSub && !showAsset && (
                <Button
                  onClick={() => setShowSub(false)}
                  variant={"outline"}
                  size={"sm"}
                  className="px-4"
                >
                  Main Categories
                </Button>
              )}
              {showSub && showAsset && (
                <Button
                  onClick={() => setShowAsset(false)}
                  variant={"outline"}
                  size={"sm"}
                  className="px-4"
                >
                  SubCategories
                </Button>
              )}
            </div>

            <Button variant={"print"} onClick={() => window.history.back()}>
              Back
            </Button>
          </div>
        </div>
      </section>
      <div className="lg:col-span-8 col-span-8">
        <main className="grid grid-cols-12 w-full gap-4 p-4">
          {showSub && !showAsset
            ? availableAssetCategorySub.map((item, index) => (
                <div
                  key={item.Category_Name}
                  className="col-span-12 lg:col-span-3"
                >
                  {renderDataCard(
                    item.Category_Name,
                    item.Category_icon,
                    item.Available_Assets,
                    item.Group_Id,
                    getRandomColor(),
                    index,
                    "sub"
                  )}
                </div>
              ))
            : showSub && showAsset
            ? availableAssetCategoryAsset.map((item, index) => (
                <div
                  key={item.Category_Name}
                  className="col-span-12 lg:col-span-3"
                >
                  {renderDataCard(
                    item.Category_Name,
                    item.Category_icon,
                    item.Available_Assets,
                    item.Group_Id,
                    getRandomColor(),
                    index,
                    "Main"
                  )}
                </div>
              ))
            : availableAssetCategory.map((item, index) => (
                <div
                  key={item.Category_Name}
                  className="col-span-12 lg:col-span-3"
                >
                  {renderDataCard(
                    item.Category_Name,
                    item.Category_icon,
                    item.Available_Assets,
                    item.Group_Id,
                    getRandomColor(),
                    index,
                    "asset"
                  )}
                </div>
              ))}
        </main>
      </div>
      <div className="lg:col-span-4 col-span-4 mt-4 w-full cursor-pointer bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg p-3 shadow-md flex items-center gap-4 transition-transform transform hover:scale-105 hover:shadow-lg duration-300 ease-out fade-in opacity-100 translate-y-0">
        <ChartCard
          title={
            showSub && !showAsset
              ? "SubCategory Wise In Stock Asset"
              : showAsset
              ? "Assets In Stock Asset"
              : "Category Wise In Stock Asset"
          }
          data={
            showSub && !showAsset
              ? availableAssetCategorySub
              : showAsset
              ? availableAssetCategoryAsset
              : availableAssetCategory
          }
        />
      </div>
    </main>
  );
};

export default Page;
