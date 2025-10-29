"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { treeData } from "@/constant/modules";
import { usePathname } from "next/navigation";
const Autovyn = () => {
  const user = useCurrentUser();
  const [checkedKeys, setCheckedKeys] = useState([]);
  const [data, setData] = useState([]);

  const pathname = usePathname();

  // Filter tree data for only the "Payroll" node and its children
  const getPayrollChildren = (treeData) => {
    const payrollNode = treeData.find((item) => item.url === pathname);
    return payrollNode?.children || [];
  };

  const fetchData = () => {
    if (user?.name) {
      setCheckedKeys(user?.role || []);
      const payrollChildren = getPayrollChildren(treeData);
      setData(payrollChildren);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="grid grid-cols-12 w-full">
      <div className="col-span-12 w-full flex flex-wrap gap-4">
        {/* <div className="h-screen w-full flex flex-wrap gap-3"> */}
        {data
  ?.filter((child) => 
    child.children?.some((subChild) => checkedKeys.includes(subChild.key))
  ).map((child) => (
          <div
            key={child.key}
            className="rounded flex-shrink-0  flex-wrap dark:bg-[#1e293b] border border-[#b5bfcb] justify-center shadow"
          >
            <Link href={child.url} key={child.key} className="cursor-pointer w-full">
           <h1 className="w-full rounded flex justify-between
                bg-[#f3f8fc] dark:bg-[#1e293b] dark:border-b dark:border-[#334155] 
                shadow p-1 font-semibold text-[22px] uppercase
                text-[#1b3152] dark:text-[#37a9dd]
                  hover:text-primary  hover:font-bold">
                  {child.title?.replace(/\|/g, "")}
                </h1>
            </Link>

            <div className="mt-1 w-[430px] h-[300px] overflow-y-scroll">
              <ul className="text-start">
                {child.children
                  ?.filter((subChild) => checkedKeys.includes(subChild.key)) // Filter based on checkedKeys
                  .map((subChild) => (
                    <Link href={subChild.url} key={subChild.key} className=" cursor-pointer  w-full">
                      <li key={subChild.key} className={`submenu-item flex justify-between px-2 cursor-pointer my-0.5 text-[18px] whitespace-nowrap text-ellipsis  ${subChild.border ? 'border-b-2 ' : 'border-b border-body-color border-dashed'} hover:text-primary  hover:font-bold`}>
                        <div className="">
                          {subChild.title?.replace(/\|/g, '')}
                        </div>
                        <span className=" text-primary dark:text-white capitalize">
                          {subChild.ShortCut}
                        </span>
                      </li>
                    </Link>
                  ))}

              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>

  );
};

export default Autovyn;
