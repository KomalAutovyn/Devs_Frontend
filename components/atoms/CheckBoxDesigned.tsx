import React, { ChangeEvent, FC, InputHTMLAttributes, useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Checkbox } from "antd";


const CheckBoxDesign = ({ name, title, handleInputChange, className = "", firstvalue }: { firstvalue: boolean, className: string, name: string, title: string, handleInputChange: any }) => {
  const [value, setValue] = useState(false);
  useEffect(() => {
    setValue(firstvalue);
  }, [firstvalue])

  return (
    <>
      <label htmlFor={title} onClick={() => { handleInputChange(name, !value); setValue(!value) }} className={`
                  cursor-pointer text-center flex justify-between px-2  
                  ${value ? 'bg-[#bfdbfe] dark:bg-[#5f679f]' :
          'text-[#7c7f85]  dark:text-white dark:bg-input ring-1'}
                    rounded h-8 flex items-center hover:shadow-sm hover:shadow-dark font-medium ${className}`}>
        <Checkbox
          checked={value}
          className="mr-2"
          name={name}
        />
        {title}
      </label>
    </>
  );
};
export default CheckBoxDesign;
