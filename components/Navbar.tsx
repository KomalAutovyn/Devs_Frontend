"use client";
import React, { useState, useEffect } from "react";
import { treeData } from "@/constant/modules";
import Image from "next/image";
import ThemeToggler from "@/app/ThemeToggler";
import { FaToggleOn, FaToggleOff } from "react-icons/fa";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useCurrentUser } from "../app/hooks/use-current-user";
import { Button } from "./ui/button";

const { data: session, update } = useSession();
const user = useCurrentUser();
const Navbar = ({ children }) => {
  const [checkedKeys, setCheckedKeys] = useState([]);
  const [activeFirstLevel, setActiveFirstLevel] = useState(null);
  const [activeSecondLevel, setActiveSecondLevel] = useState(null);
  const [activeThirdLevel, setActiveThirdLevel] = useState(null);
  const [firstHeaderVisible, setFirstHeaderVisible] = useState(true);
  const [submodule, setSubmodule] = useState([]);
  const [submenu, setSubmenu] = useState([]);

  useEffect(() => {
    const fetchData = () => {
      if (user?.name) {
        setCheckedKeys(user?.role || []);
      }
    };
    fetchData();
  }, []);

  const toggleHeaders = () => {
    setFirstHeaderVisible(!firstHeaderVisible);
  };
  const ToggleIcon = firstHeaderVisible ? FaToggleOn : FaToggleOff;

  const handleIconClick = (index: number, item) => {
    setSubmenu([]);
    const menu2 = item.children;
    setSubmodule(menu2 || []);
    setFirstHeaderVisible(false);
    setActiveFirstLevel(index);
  };

  const multibranch = async (branch, multi) => {
    await update({
      ...session,
      user: {
        ...session?.user,
        multi: branch,
        branch: multi,
      },
    });
  };

  const handlemulti = () => {
    multibranch(user.branch, user.multi);
  };

  const handleSubMenuClick = (index, Item) => {
    const menu1 = Item.children.filter((child) =>
      checkedKeys.includes(child.key)
    );
    setSubmenu(menu1 || []);
    setActiveSecondLevel(index);
    setActiveThirdLevel(null);
  };

  const handleThirdClick = (index) => {
    setActiveThirdLevel(index);
  };

  return (
    <>
      <div className="h-screen w-screen hidden  xl:block  relative  ">
        <aside className="h-full w-16  pt-5 flex flex-col space-y-10 items-center  text-white justify-center relative bg-opacity-80 !bg-trans dark:!bg-primary dark:!bg-opacity-20 ' shadow-sticky !transition'">
          {treeData.map((item, index) => (
            <div
              key={index}
              className={`z-50 cursor-pointer h-10 w-10 flex items-center justify-center rounded-lg hover:duration-300 hover:ease-linear ${activeFirstLevel === index ? "text-primary" : ""
                }`}
              onClick={() => handleIconClick(index, item)}
            >
              {item.icon}
            </div>
          ))}
        </aside>

        <div className="w-full h-full top-0 fixed flex flex-col ">
          <header
            className={`h-12 w-full flex items-center relative justify-end px-5 space-x-10 rounded-bl-[50px] bg-white '!fixed !z-[9999] dark:!bg-dark dark:!bg-opacity-10' shadow-sticky !transition ${firstHeaderVisible ? "" : "hidden"
              }`}
          >
            <Button variant={"outline"} onClick={handlemulti}>
              Branch - {user?.branch}
            </Button>

            <input
              type="text"
              placeholder="  Search..."
              className="h-8 border dark:bg-input hidden lg:block md:block border-gray-300  rounded-md "
            />

            <ThemeToggler />
            <div>
              <ToggleIcon
                size={24}
                onClick={toggleHeaders}
                className="h-10 w-10 rounded-full cursor-pointer"
              />
            </div>

            <div className="h-10 w-10 rounded-full uppercase text-3xl font-extrabold   cursor-pointer py-1 border-2 border-blue-400 flex items-center justify-center overflow-hidden">
              <div
                className="whitespace-nowrap overflow-hidden text-overflow-ellipsis"
                onClick={signOut}
              >
                {user?.name.slice(0, 1)}
              </div>
            </div>
          </header>
          <header
            className={`h-12 w-full flex items-center relative justify-end px-5 space-x-10 rounded-bl-[50px] bg-white '!fixed !z-[9999] dark:!bg-dark dark:!bg-opacity-10' shadow-sticky !transition ${firstHeaderVisible ? "hidden" : ""
              }`}
          >
            <Image src="/logo.png" alt="Autovyn" width={40} height={40} />

            <div className="container">
              <div className="relative -mx-2 flex items-center justify-between">
                <div className="flex w-full items-center justify-between px-1">
                  <div>
                    <ul className="flex">
                      {submodule.map((Item, Index) => (
                        // <Link href={Item.url} key={Item.key}>
                        <li
                          key={Item.key}
                          className={`submenu-item flex-col px-2 cursor-pointer ${activeSecondLevel === Index ? "text-primary" : ""
                            }`}
                          onClick={() => handleSubMenuClick(Index, Item)}
                        >
                          {Item.title}
                        </li>
                        // </Link>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <ThemeToggler />
            <ToggleIcon
              size={24}
              onClick={toggleHeaders}
              className="h-10 w-10 cursor-pointer"
            />
          </header>
          <header
            className={`h-12 w-full ml-16 flex items-center relative  px-5  bg-opacity-80 !bg-trans text-white '!fixed !z-[9999] dark:!bg-primary dark:!bg-opacity-20 ' shadow-sticky !transition 
           `}
          >
            <div className="pl-20"></div>
            {submenu?.map((item, index) => (
              <Link href={item.url} key={item.key}>
                <div
                  onClick={() => handleThirdClick(index)}
                  key={item.key}
                  className={`font-normal px-2 ${activeThirdLevel === index ? "text-primary" : ""
                    }`}
                >
                  {item.title}
                </div>
              </Link>
            ))}
          </header>
          <main
            className="ml-16 h-full flex  relative overflow-y-scroll bg-off dark:bg-black"
            style={{ width: "calc(100% - 4rem)" }}
          >
            <div className="h-full w-full m-2  items-start justify-start rounded-tl ">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* sm */}

      <div className="h-screen w-screen block xl:hidden  relative  bg-off dark:bg-black">
        <header
          className={`h-12 rounded-bl-[50px] w-full  flex items-center relative justify-end px-5 space-x-10  bg-white '!fixed !z-[9999] dark:!bg-dark dark:!bg-opacity-10' shadow-sticky !transition ${firstHeaderVisible ? "" : "hidden"
            }`}
        >
          <Button variant={"outline"} onClick={handlemulti}>
            Branch - {user?.branch}
          </Button>
          <input
            type="text"
            placeholder="  Search..."
            className="h-8 border dark:bg-input hidden lg:block md:block border-gray-300  rounded-md "
          />

          <ThemeToggler />
          <div className="h-10 w-10 rounded-full uppercase text-3xl font-extrabold   cursor-pointer py-1 border-2 border-blue-400 flex items-center justify-center overflow-hidden">
            <div
              className="whitespace-nowrap overflow-hidden text-overflow-ellipsis"
              onClick={signOut}
            >
              {user?.name.slice(0, 1)}
            </div>
          </div>
        </header>

        <div className="h-full p-1 overflow-y-scroll  ">{children}</div>
      </div>
    </>
  );
};
export default Navbar;

const multibranch = async (branch, multi) => {
  await update({
    ...session,
    user: {
      ...session?.user,
      multi: branch,
      branch: multi,
    },
  });
};

export const handlemulti = () => {
  multibranch(user.branch, user.multi);
};
